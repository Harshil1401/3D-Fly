/* eslint-disable no-unused-vars */
import React from "react";
import { FaUsers, FaAward, FaLightbulb, FaHandshake, FaRocket, FaHeart } from "react-icons/fa";

const AboutUs = () => {
  const values = [
    { icon: <FaLightbulb size={32} />, title: "Innovation", description: "We constantly push the boundaries of 3D printing technology to deliver cutting-edge solutions." },
    { icon: <FaAward size={32} />, title: "Excellence", description: "Our commitment to quality ensures every project meets the highest standards of precision and craftsmanship." },
    { icon: <FaHandshake size={32} />, title: "Partnership", description: "We work closely with our clients to understand their vision and bring it to life through collaboration." },
    { icon: <FaRocket size={32} />, title: "Speed", description: "Fast turnaround times without compromising on quality, helping you meet your deadlines." },
    { icon: <FaHeart size={32} />, title: "Passion", description: "We love what we do, and it shows in every project we complete with dedication and enthusiasm." },
    { icon: <FaUsers size={32} />, title: "Community", description: "Building lasting relationships with clients, partners, and the maker community worldwide." },
  ];

  const team = [
    { name: "Jaimin Desai", role: "Production Engineer", image: "https://static.vecteezy.com/system/resources/thumbnails/045/782/633/small_2x/confident-businessman-in-modern-office-setting-professional-portrait-corporate-attire-natural-light-photo.jpg" },
    { name: "Aakash Devani", role: "Mechanical Engineer", image: "https://img.freepik.com/free-photo/smiling-young-male-professional-standing-with-arms-crossed-while-making-eye-contact-against-isolated-background_662251-838.jpg?semt=ais_hybrid&w=740&q=80" },
  ];

  const milestones = [
    { year: "2018", title: "Company Founded", description: "Started with a vision to democratize 3D printing technology." },
    { year: "2019", title: "First Major Contract", description: "Secured partnership with leading automotive manufacturer." },
    { year: "2021", title: "10,000 Projects", description: "Reached milestone of 10,000 successfully completed projects." },
    { year: "2023", title: "Global Expansion", description: "Opened facilities in Europe and Asia to serve clients worldwide." },
  ];

  return (
    <main className="bg-white text-gray-900 min-h-screen">
      {/* Hero Section */}
      <section
        className="relative flex items-center justify-center text-center min-h-screen bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-white bg-opacity-70"></div>
        <div className="relative z-10 container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-4 drop-shadow-lg">
            About <span className="text-blue-600">Our Story</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto mb-8 drop-shadow-md">
            Founded with a passion for innovation, we've been transforming ideas into reality through cutting-edge 3D printing technology since 2018.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We believe that everyone should have access to professional-grade 3D printing services. Our mission is to bridge the gap between imagination and creation, making advanced manufacturing accessible to businesses, entrepreneurs, and innovators worldwide.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Through our commitment to quality, innovation, and customer satisfaction, we've become a trusted partner for thousands of clients across various industries, helping them bring their most ambitious projects to life.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=600&auto=format&fit=crop"
                alt="3D Printing Process"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12">
            These core values guide everything we do and shape how we interact with our clients, partners, and community.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-gray-50 border p-8 rounded-lg shadow-md text-left transition-transform duration-300 transform hover:-translate-y-2"
              >
                <div className="text-blue-600 mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Journey</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {milestone.year}
                </div>
                <h3 className="text-xl font-bold mb-2">{milestone.title}</h3>
                <p className="text-gray-600">{milestone.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Team</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12">
            Our passionate team of experts brings years of experience in 3D printing, design, and manufacturing.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 justify-center max-w-3xl mx-auto">
            {team.map((member, index) => (
              <div key={index} className="bg-white shadow-md rounded-xl p-6 text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover shadow-lg"
                />
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-blue-600 font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-800 py-16 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Work Together?</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's discuss your next project and see how we can help bring your ideas to life with our expertise and dedication.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105 shadow-lg">
            Get Started Today &rarr;
          </button>
        </div>
      </section>
    </main>
  );
};

export default AboutUs;