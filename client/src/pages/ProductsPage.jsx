import React, { useEffect, useState } from "react";
import CardProduct from "../components/CardProduct";
import CardLoading from "../components/CardLoading";
import Axios from "../utils/Axios";
import AxiosToastError from "../utils/AxiosToastError";
import noDataImage from "../assets/nothing here yet.webp";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const itemsPerPage = 10;
  const loadingArray = new Array(itemsPerPage).fill(null);

  const fetchProducts = async (currentPage) => {
    try {
      setLoading(true);
      const response = await Axios.post("/api/product/get", {
        page: currentPage,
        limit: itemsPerPage,
      });
      const { data: responseData } = response;

      if (responseData.success) {
        setProducts(responseData.data || []);
        setTotalPages(responseData.totalPages || 1);
      }
    } catch (error) {
      AxiosToastError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(page);
  }, [page]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) setPage(newPage);
  };

  return (
    <main className="bg-gray-50 min-h-screen text-gray-900">
      {/* Page Header */}
      <section className="py-16 text-center bg-white shadow-sm">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
          Our Products
        </h1>
        <p className="text-gray-600 mt-2">
          Browse our wide range of high-quality 3D printing materials and prototypes.
        </p>
      </section>

      {/* Product Listing */}
      <section className="py-16 container mx-auto px-4">
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {loading
              ? loadingArray.map((_, index) => <CardLoading key={index} />)
              : products.map((product) => (
                  <CardProduct key={product._id} data={product} />
                ))}
          </div>
        ) : !loading ? (
          <div className="flex flex-col justify-center items-center w-full mx-auto text-center py-10">
            <img
              src={noDataImage}
              className="w-full h-full max-w-xs max-h-xs block mb-4"
              alt="No products"
            />
            <p className="font-semibold text-xl text-gray-700 my-2">No Products Available Yet</p>
            <p className="text-gray-500">Please check back later!</p>
          </div>
        ) : null}

        {/* Pagination */}
        {!loading && products.length > 0 && (
          <div className="flex justify-center mt-12 gap-2">
            <button
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              className="px-3 py-1 bg-blue-600 text-white rounded disabled:bg-gray-400"
            >
              Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => handlePageChange(p)}
                className={`px-3 py-1 rounded ${
                  p === page
                    ? "bg-blue-700 text-white"
                    : "bg-blue-500 text-white hover:bg-blue-600"
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => handlePageChange(page + 1)}
              disabled={page === totalPages}
              className="px-3 py-1 bg-blue-600 text-white rounded disabled:bg-gray-400"
            >
              Next
            </button>
          </div>
        )}
      </section>
    </main>
  );
};

export default ProductsPage;
