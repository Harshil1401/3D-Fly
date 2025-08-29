/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaQuestionCircle, FaHeadset } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    projectType: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We\'ll get back to you soon.');
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      projectType: ''
    });
  };

  const contactInfo = [
    { icon: <FaPhone size={24} />, title: "Phone", info: "+91 89800 05808", subInfo: "Mon-Fri 9AM-6PM EST" },
    { icon: <FaEnvelope size={24} />, title: "Email", info: "support@3dfly.co.in", subInfo: "We reply within 24 hours" },
    { icon: <FaMapMarkerAlt size={24} />, title: "Address", info: "1st Floor, Shop No A-104, Nilkanth Palace, Nansad Road, Kamrej, Surat", subInfo: " Gujarat 394180" },
    { icon: <FaClock size={24} />, title: "Business Hours", info: "Monday - Friday", subInfo: "9:00 AM - 6:00 PM EST" },
  ];

  const faqs = [
    { 
      question: "What file formats do you accept?", 
      answer: "We accept STL, OBJ, 3MF, and other common 3D file formats. We can also work with CAD files like STEP and IGES." 
    },
    { 
      question: "How long does production take?", 
      answer: "Standard projects typically take 3-7 business days. Rush orders can be completed in 24-48 hours for an additional fee." 
    },
    { 
      question: "Do you offer design services?", 
      answer: "Yes! Our team of experienced designers can help you create or optimize your 3D models for printing." 
    },
    { 
      question: "What's your minimum order quantity?", 
      answer: "We have no minimum order quantity. Whether you need one prototype or hundreds of parts, we can help." 
    },
    { 
      question: "Do you ship internationally?", 
      answer: "Yes, we ship worldwide. Shipping costs and delivery times vary by location." 
    },
  ];

  const offices = [
    { 
      city: "New York", 
      address: "123 Innovation Drive, Tech City, TC 12345", 
      phone: "+1 (555) 123-4567",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=400&h=300&auto=format&fit=crop"
    },
    { 
      city: "Los Angeles", 
      address: "456 Creative Blvd, LA, CA 90210", 
      phone: "+1 (555) 987-6543",
      image: "https://images.unsplash.com/photo-1444927714506-8492d94b5ba0?q=80&w=400&h=300&auto=format&fit=crop"
    },
    { 
      city: "London", 
      address: "789 Tech Street, London, UK EC1A 1BB", 
      phone: "+44 20 1234 5678",
      image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=400&h=300&auto=format&fit=crop"
    },
  ];

  return (
    <main className="bg-white text-gray-900 min-h-screen">
      {/* Hero Section */}
      <section
        className="relative flex items-center justify-center text-center min-h-96 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?q=80&w=2074&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-white bg-opacity-70"></div>
        <div className="relative z-10 container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-4 drop-shadow-lg">
            Get In <span className="text-blue-600">Touch</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto mb-8 drop-shadow-md">
            Ready to bring your ideas to life? We're here to help with expert consultation and personalized service.
          </p>
        </div>
      </section>

      Contact Info Cards
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow duration-300">
                <div className="text-blue-600 mb-4 flex justify-center">{info.icon}</div>
                <h3 className="text-lg font-bold mb-2">{info.title}</h3>
                <p className="text-gray-900 font-medium">{info.info}</p>
                <p className="text-gray-600 text-sm">{info.subInfo}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="+91 1234567890"
                    />
                  </div>
                  <div>
                    <label htmlFor="projectType" className="block text-sm font-medium text-gray-700 mb-2">
                      Project Type
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select project type</option>
                      <option value="prototype">Prototype</option>
                      <option value="production">Production Run</option>
                      <option value="design">Design Service</option>
                      <option value="consultation">Consultation</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Brief description of your project"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="6"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
                    placeholder="Please provide details about your project, timeline, and any specific requirements..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300 transform hover:scale-105 shadow-lg"
                >
                  Send Message &rarr;
                </button>
              </form>
            </div>

            {/* Map Placeholder */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Location</h2>
              <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center mb-6">
                <div className="text-center text-gray-600">
                  <FaMapMarkerAlt size={48} className="mx-auto mb-4" />
                  <p className="text-lg">Interactive Map</p>
                  <p className="text-sm">1st Floor, Shop No A-104, Nilkanth Palace, Nansad Road,
                    <br /> 
                    Kamrej, Surat, Gujarat 394180</p>
                </div>
              </div>
              
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <FaHeadset className="mr-2 text-blue-600" />
                  Need Immediate Help?
                </h3>
                <p className="text-gray-600 mb-4">
                  For urgent inquiries or technical support, call us directly. Our team is standing by to assist you.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a 
                    href="tel:+15551234567" 
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg text-center transition duration-300"
                  >
                    Call Now
                  </a>
                  <a 
                    href="mailto:hello@3dprinting.com" 
                    className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-lg text-center transition duration-300"
                  >
                    Email Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Our Global Offices</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            With locations worldwide, we're always close by to serve your 3D printing needs.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {offices.map((office, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <img src={office.image} alt={office.city} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{office.city}</h3>
                  <p className="text-gray-600 mb-2">{office.address}</p>
                  <p className="text-blue-600 font-medium">{office.phone}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Quick answers to common questions. Can't find what you're looking for? Contact us directly.
          </p>
          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <div key={index} className="mb-6 p-6 bg-gray-50 rounded-lg">
                <h3 className="text-lg font-bold mb-3 flex items-start">
                  <FaQuestionCircle className="mr-3 mt-1 text-blue-600 flex-shrink-0" />
                  {faq.question}
                </h3>
                <p className="text-gray-600 ml-8">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-800 py-16 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust us with their 3D printing needs. Get your project started today.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105 shadow-lg">
            Upload Your Files &rarr;
          </button>
        </div>
      </section>
    </main>
  );
};

export default Contact;