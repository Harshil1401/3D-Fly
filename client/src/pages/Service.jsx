import React from "react";
import { FaCube, FaCog, FaBolt, FaShieldAlt, FaPalette, FaIndustry, FaGraduationCap, FaMedkit } from "react-icons/fa";

const Service = () => {
  const services = [
    { 
      icon: <FaCube size={40} />, 
      title: "3D Printing", 
      description: "High-quality 3D printing with multiple material options including PLA, ABS, PETG, and specialty filaments.",
      features: ["Multi-material printing", "High resolution up to 0.1mm", "Large build volumes", "Post-processing included"]
    },
    { 
      icon: <FaCog size={40} />, 
      title: "Custom Design", 
      description: "Professional design services from concept to completion with expert CAD modeling and optimization.",
      features: ["CAD modeling", "Design optimization", "Prototyping consultation", "File preparation"]
    },
    { 
      icon: <FaBolt size={40} />, 
      title: "Rapid Prototyping", 
      description: "Fast turnaround prototyping services to accelerate your product development cycle.",
      features: ["24-48 hour turnaround", "Multiple iterations", "Functional prototypes", "Design validation"]
    },
    { 
      icon: <FaShieldAlt size={40} />, 
      title: "Quality Assurance", 
      description: "Comprehensive quality control with dimensional accuracy verification and material testing.",
      features: ["Dimensional inspection", "Material testing", "Surface finish analysis", "Quality certificates"]
    },
    { 
      icon: <FaPalette size={40} />, 
      title: "Finishing Services", 
      description: "Professional post-processing including sanding, painting, and assembly services.",
      features: ["Surface smoothing", "Custom painting", "Assembly services", "Packaging solutions"]
    },
    { 
      icon: <FaIndustry size={40} />, 
      title: "Production Runs", 
      description: "Small to medium production runs with consistent quality and competitive pricing.",
      features: ["Batch production", "Quality consistency", "Competitive pricing", "Inventory management"]
    },
  ];

  const industries = [
    { icon: <FaIndustry size={32} />, title: "Automotive", description: "Prototypes, tooling, and custom parts for automotive applications." },
    { icon: <FaMedkit size={32} />, title: "Healthcare", description: "Medical devices, prosthetics, and anatomical models with biocompatible materials." },
    { icon: <FaGraduationCap size={32} />, title: "Education", description: "Educational models, research prototypes, and academic project support." },
    { icon: <FaCog size={32} />, title: "Manufacturing", description: "Tooling, fixtures, and custom manufacturing solutions." },
  ];

  const process = [
    { step: "01", title: "Consultation", description: "We discuss your project requirements and provide expert recommendations." },
    { step: "02", title: "Design & Quote", description: "File review, design optimization, and detailed pricing proposal." },
    { step: "03", title: "Production", description: "Professional 3D printing with real-time progress updates." },
    { step: "04", title: "Quality Check", description: "Thorough inspection and quality assurance before delivery." },
    { step: "05", title: "Delivery", description: "Secure packaging and fast shipping to your location." },
  ];

  const materials = [
    { name: "PLA", properties: "Biodegradable, Easy to print", applications: "Prototypes, Educational models" },
    { name: "ABS", properties: "Durable, Heat resistant", applications: "Functional parts, Automotive" },
    { name: "PETG", properties: "Chemical resistant, Clear", applications: "Medical, Food-safe applications" },
    { name: "TPU", properties: "Flexible, Elastic", applications: "Gaskets, Phone cases, Toys" },
    { name: "Carbon Fiber", properties: "Lightweight, Strong", applications: "Aerospace, High-performance parts" },
    { name: "Metal Filled", properties: "Heavy, Conductive", applications: "Decorative, Electronics" },
  ];

  return (
    <main className="bg-white text-gray-900 min-h-screen">
      {/* Hero Section */}
      <section
        className="relative flex items-center justify-center text-center min-h-screen bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581092795442-1c3e07c8a140?q=80&w=2070&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-white bg-opacity-70"></div>
        <div className="relative z-10 container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-4 drop-shadow-lg">
            Our <span className="text-blue-600">Services</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto mb-8 drop-shadow-md">
            Comprehensive 3D printing solutions tailored to meet your specific needs, from prototyping to production.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105 shadow-lg">
            Get Custom Quote &rarr;
          </button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">What We Offer</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            From concept to completion, we provide end-to-end 3D printing solutions with unmatched quality and service.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white border p-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="text-blue-600 mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-gray-500 flex items-center">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Our Process</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            A streamlined workflow designed to deliver exceptional results efficiently and transparently.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {process.map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Materials We Use</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Wide selection of high-quality materials to match your specific application requirements.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {materials.map((material, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-bold mb-2 text-blue-600">{material.name}</h3>
                <p className="text-sm text-gray-600 mb-2"><strong>Properties:</strong> {material.properties}</p>
                <p className="text-sm text-gray-600"><strong>Applications:</strong> {material.applications}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Industries We Serve</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Trusted by businesses across various industries for their critical projects and applications.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {industries.map((industry, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-300">
                <div className="text-blue-600 mb-4 flex justify-center">{industry.icon}</div>
                <h3 className="text-xl font-bold mb-2">{industry.title}</h3>
                <p className="text-gray-600 text-sm">{industry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-800 py-16 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Get a personalized quote for your project today. Our experts are ready to help you choose the right materials and processes.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105 shadow-lg">
              Request Quote &rarr;
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white hover:text-slate-800 text-white font-bold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105">
              View Portfolio
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Service;