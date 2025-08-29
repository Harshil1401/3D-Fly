/* eslint-disable no-unused-vars */
import React from 'react'
import { IoClose } from 'react-icons/io5'
import { Link, useNavigate } from 'react-router-dom'
import { useGlobalContext } from '../provider/GlobalProvider'
import { DisplayPriceInRupees } from '../utils/DisplayPriceInRupees'
import { FaCaretRight } from "react-icons/fa";
import { useSelector } from 'react-redux'
import AddToCartButton from './AddToCartButton'
import { pricewithDiscount } from '../utils/PriceWithDiscount'
import imageEmpty from '../assets/empty_cart.webp'
import toast from 'react-hot-toast'

const DisplayCartItem = ({ close }) => {
  const { notDiscountTotalPrice, totalPrice, totalQty } = useGlobalContext()
  const cartItem = useSelector(state => state.cartItem.cart)
  const user = useSelector(state => state.user)
  const navigate = useNavigate()

  const redirectToCheckoutPage = () => {
    if (user?._id) {
      navigate("/checkout")
      if (close) {
        close()
      }
      return
    }
    toast("Please Login")
  }

  return (
    <section className="bg-black/50 fixed top-0 bottom-0 right-0 left-0 z-50">
      <div className="bg-white w-full max-w-sm min-h-screen max-h-screen ml-auto shadow-xl flex flex-col">
        
        {/* Header */}
        <div className="flex items-center p-4 border-b shadow-sm justify-between">
          <h2 className="font-semibold text-gray-800 text-lg">Your Cart</h2>
          <Link to={"/"} className="lg:hidden">
            <IoClose size={25} />
          </Link>
          <button onClick={close} className="hidden lg:block">
            <IoClose size={25} />
          </button>
        </div>

        {/* Cart Content */}
        <div className="flex-1 bg-blue-50 p-3 flex flex-col gap-4 overflow-auto">
          {cartItem[0] ? (
            <>
              {/* Savings Box */}
              <div className="flex items-center justify-between px-4 py-2 bg-blue-100 text-blue-600 rounded-xl font-medium">
                <p>Your total savings</p>
                <p>{DisplayPriceInRupees(notDiscountTotalPrice - totalPrice)}</p>
              </div>

              {/* Cart Items */}
              <div className="bg-white rounded-2xl shadow p-4 grid gap-5">
                {cartItem.map((item) => (
                  <div
                    key={item?._id + "cartItemDisplay"}
                    className="flex w-full gap-4"
                  >
                    <div className="w-16 h-16 min-h-16 min-w-16 border rounded-xl bg-gray-100 flex items-center justify-center overflow-hidden">
                      <img
                        src={item?.productId?.image[0]}
                        alt={item?.productId?.name}
                        className="object-scale-down w-full h-full"
                      />
                    </div>
                    <div className="w-full text-sm text-gray-700">
                      <p className="line-clamp-2 font-medium">{item?.productId?.name}</p>
                      <p className="text-gray-500 text-xs">{item?.productId?.unit}</p>
                      <p className="font-semibold text-blue-600">
                        {DisplayPriceInRupees(
                          pricewithDiscount(item?.productId?.price, item?.productId?.discount)
                        )}
                      </p>
                    </div>
                    <div>
                      <AddToCartButton data={item?.productId} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Bill Details */}
              <div className="bg-white rounded-2xl shadow p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Bill details</h3>
                <div className="flex justify-between text-gray-700 text-sm">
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
                <div className="flex justify-between text-gray-700 text-sm mt-1">
                  <p>Quantity total</p>
                  <p>{totalQty} item(s)</p>
                </div>
                <div className="flex justify-between text-gray-700 text-sm mt-1">
                  <p>Delivery Charge</p>
                  <p className="text-green-600 font-medium">Free</p>
                </div>
                <div className="flex justify-between font-semibold text-lg text-gray-900 border-t pt-3 mt-3">
                  <p>Grand total</p>
                  <p>{DisplayPriceInRupees(totalPrice)}</p>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white flex flex-col justify-center items-center rounded-2xl shadow p-6">
              <img
                src={imageEmpty}
                alt="Empty cart"
                className="w-40 h-40 object-contain mb-4"
              />
              <Link
                onClick={close}
                to={"/"}
                className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-xl text-white font-semibold transition"
              >
                Shop Now
              </Link>
            </div>
          )}
        </div>

        {/* Footer / Proceed Button */}
        {cartItem[0] && (
          <div className="p-3 border-t bg-white shadow-inner">
            <div className="bg-blue-600 text-white px-4 py-3 rounded-xl flex items-center justify-between font-semibold">
              <div>{DisplayPriceInRupees(totalPrice)}</div>
              <button
                onClick={redirectToCheckoutPage}
                className="flex items-center gap-1 hover:underline"
              >
                Proceed
                <FaCaretRight />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default DisplayCartItem
