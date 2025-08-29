import React, { useState } from "react";
import { useGlobalContext } from "../provider/GlobalProvider";
import { DisplayPriceInRupees } from "../utils/DisplayPriceInRupees";
import AddAddress from "../components/AddAddress";
import { useSelector } from "react-redux";
import AxiosToastError from "../utils/AxiosToastError";
import Axios from "../utils/Axios";
import SummaryApi from "../common/SummaryApi";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";

const CheckoutPage = () => {
  const {
    notDiscountTotalPrice,
    totalPrice,
    totalQty,
    fetchCartItem,
    fetchOrder,
  } = useGlobalContext();
  const [openAddress, setOpenAddress] = useState(false);
  const addressList = useSelector((state) => state.addresses.addressList);
  const [selectAddress, setSelectAddress] = useState("");
  const cartItemsList = useSelector((state) => state.cartItem.cart);
  const navigate = useNavigate();

  const handleCashOnDelivery = async () => {
    try {
      const response = await Axios({
        ...SummaryApi.CashOnDeliveryOrder,
        data: {
          list_items: cartItemsList,
          addressId: addressList[selectAddress]?._id,
          subTotalAmt: totalPrice,
          totalAmt: totalPrice,
        },
      });

      const { data: responseData } = response;

      if (responseData.success) {
        toast.success(responseData.message);
        if (fetchCartItem) fetchCartItem();
        if (fetchOrder) fetchOrder();

        navigate("/success", { state: { text: "Order" } });
      }
    } catch (error) {
      AxiosToastError(error);
    }
  };

  const handleOnlinePayment = async () => {
    try {
      toast.loading("Loading...");
      const stripePublicKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY;
      const stripePromise = await loadStripe(stripePublicKey);

      const response = await Axios({
        ...SummaryApi.payment_url,
        data: {
          list_items: cartItemsList,
          addressId: addressList[selectAddress]?._id,
          subTotalAmt: totalPrice,
          totalAmt: totalPrice,
        },
      });

      const { data: responseData } = response;
      stripePromise.redirectToCheckout({ sessionId: responseData.id });

      if (fetchCartItem) fetchCartItem();
      if (fetchOrder) fetchOrder();
    } catch (error) {
      AxiosToastError(error);
    }
  };

  return (
    <section className="bg-blue-50 min-h-screen py-6">
      <div className="container mx-auto p-4 flex flex-col lg:flex-row gap-6">
        
        {/* Address Section */}
        <div className="w-full bg-white rounded-2xl shadow-md p-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-800">
            Choose your address
          </h3>
          <div className="grid gap-4">
            {addressList.map((address, index) => (
              <label
                key={address._id || index}
                htmlFor={"address" + index}
                className={!address.status ? "hidden" : undefined}
              >
                <div className="border rounded-xl p-4 flex gap-4 hover:bg-blue-50 transition cursor-pointer">
                  <div>
                    <input
                      id={"address" + index}
                      type="radio"
                      value={index}
                      onChange={(e) => setSelectAddress(e.target.value)}
                      name="address"
                    />
                  </div>
                  <div className="text-gray-700">
                    <p className="font-semibold">{address.address_line}</p>
                    <p>{address.city}, {address.state}</p>
                    <p>{address.country} - {address.pincode}</p>
                    <p className="text-sm text-gray-500">{address.mobile}</p>
                  </div>
                </div>
              </label>
            ))}

            {/* Add new address */}
            <div
              onClick={() => setOpenAddress(true)}
              className="h-16 bg-blue-50 border-2 border-dashed rounded-xl flex justify-center items-center cursor-pointer hover:bg-blue-100 transition"
            >
              <span className="text-blue-600 font-medium">+ Add address</span>
            </div>
          </div>
        </div>

        {/* Summary Section */}
        <div className="w-full lg:max-w-md bg-white rounded-2xl shadow-md p-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-800">Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between text-gray-700">
              <p>Items total</p>
              <p className="flex items-center gap-2">
                <span className="line-through text-gray-400">
                  {DisplayPriceInRupees(notDiscountTotalPrice)}
                </span>
                <span className="font-medium">
                  {DisplayPriceInRupees(totalPrice)}
                </span>
              </p>
            </div>

            <div className="flex justify-between text-gray-700">
              <p>Quantity total</p>
              <p>{totalQty} item(s)</p>
            </div>

            <div className="flex justify-between text-gray-700">
              <p>Delivery Charge</p>
              <p className="text-green-600 font-medium">Free</p>
            </div>

            <div className="flex justify-between font-semibold text-lg text-gray-900 border-t pt-3">
              <p>Grand total</p>
              <p>{DisplayPriceInRupees(totalPrice)}</p>
            </div>
          </div>

          {/* Payment Buttons */}
          <div className="mt-6 flex flex-col gap-4">
            <button
              className="py-3 px-4 bg-blue-600 hover:bg-blue-700 rounded-xl text-white font-semibold shadow transition"
              onClick={handleOnlinePayment}
            >
              Online Payment
            </button>

            <button
              className="py-3 px-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-xl hover:bg-blue-600 hover:text-white transition"
              onClick={handleCashOnDelivery}
            >
              Cash on Delivery
            </button>
          </div>
        </div>
      </div>

      {openAddress && <AddAddress close={() => setOpenAddress(false)} />}
    </section>
  );
};

export default CheckoutPage;
