import Stripe from "../config/stripe.js";
import CartProductModel from "../models/cartproduct.model.js";
import OrderModel from "../models/order.model.js";
import UserModel from "../models/user.model.js";
import ProductModel from "../models/product.model.js";
import sendEmail from "../config/sendEmail.js";
import { orderConfirmationTemplate } from "../utils/orderConfirmationEmail.js";
import AddressModel from "../models/address.model.js"; 
import mongoose from "mongoose";

export async function CashOnDeliveryOrderController(request, response) {
    try {
        const userId = request.userId; // auth middleware 
        const { list_items, totalAmt, addressId, subTotalAmt } = request.body;

         // 1. Check if addressId is provided
        if (!addressId) {
            return response.status(400).json({
                message: "Please select a delivery address before placing order.",
                error: true,
                success: false,
            });
        }

        // Stock check
        for (const item of list_items) {
            const product = await ProductModel.findById(item.productId?._id);
            if (!product) {
                return response.status(404).json({
                    message: `Product not found`,
                    error: true,
                    success: false,
                });
            }
            if (product.stock < item.quantity) {
                return response.status(400).json({
                    message: `Insufficient stock for ${product.name}.`,
                    error: true,
                    success: false,
                });
            }
        }

        const payload = list_items.map(el => ({
            userId,
            orderId: `ORD-${new mongoose.Types.ObjectId()}`,
            productId: el.productId._id, 
            product_details: {
                name: el.productId.name,
                image: el.productId.image,
            },
            paymentId: "",
            payment_status: "CASH ON DELIVERY",
            delivery_address: addressId,
            subTotalAmt,
            totalAmt,
        }));

        const generatedOrder = await OrderModel.insertMany(payload);

        // Decrease stock
        for (const item of list_items) {
            await ProductModel.findByIdAndUpdate(item.productId._id, {
                $inc: { stock: -item.quantity },
            });
        }

        // Remove from the cart
        await CartProductModel.deleteMany({ userId });
        await UserModel.updateOne({ _id: userId }, { shopping_cart: [] });

        // Send email
        const user = await UserModel.findById(userId);
        if (user?.email) {
            const emailHtml = orderConfirmationTemplate({
                userName: user.name || "Customer",
                orderId: payload[0].orderId,
                orderItems: list_items.map((i) => ({
                    name: i.productId.name,
                    quantity: i.quantity,
                    price: i.productId.price,
                })),
                totalAmt,
            });

            await sendEmail({
                sendTo: user.email,
                subject: "Your Order has been placed! 🎉",
                html: emailHtml,
            });
        }

        return response.json({
            message: "Order successfully",
            error: false,
            success: true,
            data: generatedOrder,
        });

    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false,
        });
    }
}


export const pricewithDiscount = (price,dis = 1)=>{
    const discountAmout = Math.ceil((Number(price) * Number(dis)) / 100)
    const actualPrice = Number(price) - Number(discountAmout)
    return actualPrice
}

export async function paymentController(request,response){
    try {
        const userId = request.userId // auth middleware 
        const { list_items, totalAmt, addressId,subTotalAmt } = request.body 

        const user = await UserModel.findById(userId)

        if (!addressId) {
            return response.status(400).json({
                message: "Please select a delivery address before placing order.",
                error: true,
                success: false,
            });
        }

        if (!list_items.length) {
            return response.status(400).json({
                message: "No items to purchase.",
                error: true,
                success: false,
            });
        }

        const line_items  = list_items.map(item =>{
            return{
               price_data : {
                    currency : 'inr',
                    product_data : {
                        name : item.productId.name,
                        images : item.productId.image,
                        metadata : {
                            productId : item.productId._id
                        }
                    },
                    unit_amount : pricewithDiscount(item.productId.price,item.productId.discount) * 100   
               },
               adjustable_quantity : {
                    enabled : true,
                    minimum : 1
               },
               quantity : item.quantity 
            }
        })

        const params = {
            submit_type : 'pay',
            mode : 'payment',
            payment_method_types : ['card'],
            customer_email : user.email,
            metadata : {
                userId : userId,
                addressId : addressId
            },
            line_items : line_items,
            success_url : `${process.env.FRONTEND_URL}/success`,
            cancel_url : `${process.env.FRONTEND_URL}/cancel`
        }

        // Decrease stock
        for (const item of list_items) {
        await ProductModel.findByIdAndUpdate(item.productId._id, {
            $inc: { stock: -item.quantity },
        });
        }

        ///remove from the cart
        const removeCartItems = await CartProductModel.deleteMany({ userId : userId })
        const updateInUser = await UserModel.updateOne({ _id : userId }, { shopping_cart : []})

        // Send email
        if (user?.email) {
            const emailHtml = orderConfirmationTemplate({
                userName: user.name || "Customer",
                orderId: "",
                orderItems: list_items.map((i) => ({
                name: i.productId.name,
                quantity: i.quantity,
                price: i.productId.price,
                })),
                totalAmt,
            });

            await sendEmail({
                sendTo: user.email,
                subject: "Your Order has been placed! 🎉",
                html: emailHtml,
            });
        }

        const session = await Stripe.checkout.sessions.create(params)

        return response.status(200).json(session)

    } catch (error) {
        return response.status(500).json({
            message : error.message || error,
            error : true,
            success : false
        })
    }
}


const getOrderProductItems = async({
    lineItems,
    userId,
    addressId,
    paymentId,
    payment_status,
 })=>{
    const productList = []

    if(lineItems?.data?.length){
        for(const item of lineItems.data){
            const product = await Stripe.products.retrieve(item.price.product)

            const paylod = {
                userId : userId,
                orderId : `ORD-${new mongoose.Types.ObjectId()}`,
                productId : product.metadata.productId, 
                product_details : {
                    name : product.name,
                    image : product.images
                } ,
                paymentId : paymentId,
                payment_status : payment_status,
                delivery_address : addressId,
                subTotalAmt  : Number(item.amount_total / 100),
                totalAmt  :  Number(item.amount_total / 100),
            }

            productList.push(paylod)
        }
    }

    return productList
}

//http://localhost:8080/api/order/webhook
export async function webhookStripe(request,response){
    const event = request.body;
    const endPointSecret = process.env.STRIPE_ENPOINT_WEBHOOK_SECRET_KEY

    console.log("event",event)

    // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object;
      const lineItems = await Stripe.checkout.sessions.listLineItems(session.id)
      const userId = session.metadata.userId
      const orderProduct = await getOrderProductItems(
        {
            lineItems : lineItems,
            userId : userId,
            addressId : session.metadata.addressId,
            paymentId  : session.payment_intent,
            payment_status : session.payment_status,
        })
    
      const order = await OrderModel.insertMany(orderProduct)

        console.log(order)
        if(Boolean(order[0])){
            const removeCartItems = await  UserModel.findByIdAndUpdate(userId,{
                shopping_cart : []
            })
            const removeCartProductDB = await CartProductModel.deleteMany({ userId : userId})
        }
      break;
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  // Return a response to acknowledge receipt of the event
  response.json({received: true});
}


export async function getOrderDetailsController(request,response){
    try {
        const userId = request.userId // order id

        const orderlist = await OrderModel.find({ userId : userId }).sort({ createdAt : -1 }).populate('delivery_address')

        return response.json({
            message : "order list",
            data : orderlist,
            error : false,
            success : true
        })
    } catch (error) {
        return response.status(500).json({
            message : error.message || error,
            error : true,
            success : false
        })
    }
}
