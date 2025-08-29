import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-50 text-gray-700 border-t border-gray-200 mt-10">
      <div className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* About */}
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-3">About 3DFly</h3>
          <p className="text-sm text-gray-600">
            3DFly is Additive manufacturing company started with intention to provide our absolute contribution to the emerging 3D printing Technology by proving finest 3D printing Solutions, Services and Materials.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="text-gray-600 hover:text-blue-600">
                Home
              </Link>
            </li>
            <li>
              <Link to="/get" className="text-gray-600 hover:text-blue-600">
                Products
              </Link>
            </li>
            <li>
              <Link to="/AboutUs" className="text-gray-600 hover:text-blue-600">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-gray-600 hover:text-blue-600">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-3">Policies</h3>
          <ul className="space-y-2">
            <li>
              <Link to="#" className="text-gray-600 hover:text-blue-600">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="#" className="text-gray-600 hover:text-blue-600">
                Terms & Conditions
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-3">Contact Us</h3>
          <p className="text-sm text-gray-600">Email: support@3dfly.co.in</p>
          <p className="text-sm text-gray-600">Phone: +91 89800 05808</p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-gray-100 border-t border-gray-200 py-4 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} Freshora. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
