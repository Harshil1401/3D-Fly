/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { FaCube, FaCog, FaBolt, FaShieldAlt, FaTruck, FaHeadset } from "react-icons/fa";

// Component Imports
import CardLoading from "../components/CardLoading";
import SummaryApi from "../common/SummaryApi";
import Axios from "../utils/Axios";
import AxiosToastError from "../utils/AxiosToastError";
import CardProduct from "../components/CardProduct";

import noDataImage from "../assets/nothing here yet.webp";

const Home = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);

  const loadingArrayCard = new Array(10).fill(null);

  const fetchData = async () => {
    try {
      setLoading(true);

      const response = await Axios({
        ...SummaryApi.getProduct,
        data: {
          page: page,
        },
      });

      const { data: responseData } = response;

      if (responseData.success) {
        if (responseData.page === 1) {
          setData(responseData.data);
        } else {
          setData((prev) => [...prev, ...responseData.data]);
        }
        setTotalPage(responseData.totalPage);
      }
    } catch (error) {
      AxiosToastError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page]);

  const handleFetchMore = () => {
    if (totalPage > page) {
      setPage((prev) => prev + 1);
    }
  };

  const services = [
    { icon: <FaCube size={32} />, title: "3D Printing", description: "Professional grade 3D printing services with multiple material options." },
    { icon: <FaCog size={32} />, title: "Custom Design", description: "Expert design consultation and custom manufacturing solutions." },
    { icon: <FaBolt size={32} />, title: "Rapid Prototyping", description: "Fast turnaround times for your prototyping needs." },
    { icon: <FaShieldAlt size={32} />, title: "Quality Assurance", description: "Rigorous quality control processes for every project." },
    { icon: <FaTruck size={32} />, title: "Fast Delivery", description: "Quick and reliable shipping worldwide." },
    { icon: <FaHeadset size={32} />, title: "Expert Support", description: "24/7 customer support from our technical experts." },
  ];

  const stats = [
    { value: "10,000+", label: "Projects Completed" },
    { value: "500+", label: "Happy Clients" },
    { value: "50+", label: "Materials Available" },
    { value: "99.9%", label: "Quality Rate" },
  ];

  return (
    <main className="bg-white text-gray-900 min-h-screen">
      {/* Hero Section */}
      <section
        className="relative flex items-center justify-center text-center min-h-screen bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1616440332828-4d76a750c1b4?q=80&w=2070&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-white bg-opacity-70"></div>
        <div className="relative z-10 container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-4 drop-shadow-lg">
            Transform Your <span className="text-blue-600">Ideas</span>
            <br />
            Into <span className="text-blue-600">Reality</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto mb-8 drop-shadow-md">
            Professional 3D printing services with cutting-edge technology and premium materials. Bring your concepts to life with precision and quality.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105 shadow-lg">
              Explore Products &rarr;
            </button>
            <button className="bg-transparent border-2 border-gray-700 hover:bg-gray-200 hover:text-gray-900 text-gray-700 font-bold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105">
              Get Quote
            </button>
          </div>
        </div>
      </section>

      {/* Services/Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12">
            We combine advanced technology with expert craftsmanship to deliver exceptional 3D printing solutions.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white border p-8 rounded-lg shadow-md text-left transition-transform duration-300 transform hover:-translate-y-2"
              >
                <div className="text-blue-600 mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-800 py-12 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <p className="text-4xl font-extrabold">{stat.value}</p>
                <p className="text-blue-100 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Listing Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto p-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Latest Products: <span className="text-blue-600">{data.length}</span>
          </h2>

          
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 py-6">
              {data.map((p, index) => (
                <CardProduct data={p} key={p?._id + "homeProduct" + index} />
              ))}
              {loading &&
                loadingArrayCard.map((_, index) => (
                  <CardLoading key={"loadinghome" + index} />
                ))}
            </div>
    

          {!data[0] && !loading && (
            <div className="flex flex-col justify-center items-center w-full mx-auto text-center py-10">
              <img
                src={noDataImage}
                className="w-full h-full max-w-xs max-h-xs block mb-4"
                alt="No products"
              />
              <p className="font-semibold text-xl text-gray-700 my-2">No Products Available Yet</p>
              <p className="text-gray-500">Please check back later!</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Home;
