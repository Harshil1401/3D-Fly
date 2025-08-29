/* eslint-disable no-unused-vars */
import React, { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import SummaryApi from '../common/SummaryApi'
import Axios from '../utils/Axios'
import AxiosToastError from '../utils/AxiosToastError'
import { FaAngleRight, FaAngleLeft } from "react-icons/fa6";
import { DisplayPriceInRupees } from '../utils/DisplayPriceInRupees'
import Divider from '../components/Divider'
import image1 from '../assets/minute_delivery.png'
import image2 from '../assets/round2.png'
import image3 from '../assets/farmer-mascot.png'
import { pricewithDiscount } from '../utils/PriceWithDiscount'
import AddToCartButton from '../components/AddToCartButton'

const ProductDisplayPage = () => {
  const params = useParams()
  let productId = params?.product?.split("-")?.slice(-1)[0]
  const [data, setData] = useState({
    name: "",
    image: []
  })
  const [image, setImage] = useState(0)
  const [loading, setLoading] = useState(false)
  const imageContainer = useRef()

  const fetchProductDetails = async () => {
    try {
      const response = await Axios({
        ...SummaryApi.getProductDetails,
        data: { productId }
      })

      const { data: responseData } = response

      if (responseData.success) {
        setData(responseData.data)
      }
    } catch (error) {
      AxiosToastError(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProductDetails()
  }, [params])

  const handleScrollRight = () => {
    imageContainer.current.scrollLeft += 100
  }
  const handleScrollLeft = () => {
    imageContainer.current.scrollLeft -= 100
  }

  return (
    <section className="container mx-auto p-4 grid lg:grid-cols-2 gap-6">
      {/* LEFT SIDE IMAGES */}
      <div>
        <div className="bg-gray-50 border border-gray-200 lg:min-h-[65vh] lg:max-h-[65vh] rounded-lg min-h-56 max-h-56 h-full w-full shadow-sm">
          <img
            src={data.image[image]}
            className="w-full h-full object-contain"
            alt={data.name}
          />
        </div>

        {/* Image indicators */}
        <div className="flex items-center justify-center gap-3 my-2">
          {data.image.map((img, index) => (
            <div
              key={img + index + "point"}
              className={`rounded-full transition-colors w-3 h-3 lg:w-5 lg:h-5 
              ${index === image ? "bg-blue-500" : "bg-gray-300"}`}
            ></div>
          ))}
        </div>

        {/* Thumbnails */}
        <div className="grid relative">
          <div
            ref={imageContainer}
            className="flex gap-4 z-10 relative w-full overflow-x-auto scrollbar-none"
          >
            {data.image.map((img, index) => (
              <div
                className="w-20 h-20 cursor-pointer border border-gray-200 rounded-lg bg-white shadow-sm"
                key={img + index}
              >
                <img
                  src={img}
                  alt="thumbnail"
                  onClick={() => setImage(index)}
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>
          <div className="w-full -ml-3 h-full hidden lg:flex justify-between absolute items-center">
            <button
              onClick={handleScrollLeft}
              className="z-10 bg-white border border-gray-200 p-1 rounded-full shadow-md hover:bg-blue-50"
            >
              <FaAngleLeft />
            </button>
            <button
              onClick={handleScrollRight}
              className="z-10 bg-white border border-gray-200 p-1 rounded-full shadow-md hover:bg-blue-50"
            >
              <FaAngleRight />
            </button>
          </div>
        </div>

        {/* Description (desktop) */}
        <div className="my-4 hidden lg:grid gap-3">
          <div>
            <p className="font-semibold text-gray-900">Description</p>
            <p className="text-gray-600">{data.description}</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900">Unit</p>
            <p className="text-gray-600">{data.unit} gm</p>
          </div>
          {data?.more_details &&
            Object.keys(data?.more_details).map((element, index) => (
              <div key={index}>
                <p className="font-semibold text-gray-900">{element}</p>
                <p className="text-gray-600">{data?.more_details[element]}</p>
              </div>
            ))}
        </div>
      </div>

      {/* RIGHT SIDE PRODUCT INFO */}
      <div className="p-4 lg:pl-7 text-base lg:text-lg">
        <p className="bg-blue-100 text-blue-700 font-medium w-fit px-2 rounded-full">
          10 Min
        </p>
        <h2 className="text-lg font-semibold lg:text-3xl text-gray-900 mt-2">
          {data.name}
        </h2>
        <p className="text-gray-600">{data.unit} gm</p>
        <Divider />

        {/* Price */}
        <div>
          <p className="text-gray-900">Price</p>
          <div className="flex items-center gap-2 lg:gap-4">
            <div className="border border-blue-600 px-4 py-2 rounded bg-blue-50 w-fit">
              <p className="font-semibold text-lg lg:text-xl text-blue-700">
                {DisplayPriceInRupees(
                  pricewithDiscount(data.price, data.discount)
                )}
              </p>
            </div>
            {data.discount && (
              <p className="line-through text-gray-500">
                {DisplayPriceInRupees(data.price)}
              </p>
            )}
            {data.discount && (
              <p className="font-bold text-blue-600 lg:text-2xl">
                {data.discount}%{" "}
                <span className="text-base text-gray-500">Discount</span>
              </p>
            )}
          </div>
        </div>

        {/* Add to Cart / Stock */}
        {data.stock === 0 ? (
          <p className="text-lg text-red-500 my-2 font-medium">
            Out of Stock
          </p>
        ) : (
          <div className="my-4">
            <AddToCartButton data={data} />
          </div>
        )}

        {/* Why shop from 3DFly */}
        <h2 className="font-semibold text-gray-900 mt-6">
          Why shop from 3DFly?
        </h2>
        <div>
          <div className="flex items-center gap-4 my-4">
            <img src={image1} alt="superfast delivery" className="w-20 h-20" />
            <div className="text-sm text-gray-700">
              <div className="font-semibold">Superfast Delivery</div>
              <p>
                Get your order delivered to your doorstep at the earliest from
                our store.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 my-4">
            <img src={image2} alt="Best prices offers" className="w-20 h-20" />
            <div className="text-sm text-gray-700">
              <div className="font-semibold">Best Prices & Quality</div>
              <p>
                We focus on precision and quality. Every product ensures the
                highest standard for your 3D printing needs.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 my-4">
            <img src={image3} alt="Wide Assortment" className="w-20 h-20" />
            <div className="text-sm text-gray-700">
              <div className="font-semibold">Wide Assortment</div>
              <p>
                From filaments to prototypes, 3DFly specializes in everything
                you need for 3D printing innovation.
              </p>
            </div>
          </div>
        </div>

        {/* Mobile description */}
        <div className="my-4 grid gap-3 lg:hidden">
          <div>
            <p className="font-semibold text-gray-900">Description</p>
            <p className="text-gray-600">{data.description}</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900">Unit</p>
            <p className="text-gray-600">{data.unit}</p>
          </div>
          {data?.more_details &&
            Object.keys(data?.more_details).map((element, index) => (
              <div key={index}>
                <p className="font-semibold text-gray-900">{element}</p>
                <p className="text-gray-600">{data?.more_details[element]}</p>
              </div>
            ))}
        </div>
      </div>
    </section>
  )
}

export default ProductDisplayPage
