import React from "react";
import Link from "next/link";

export default function ServicesPage() {
  const services = [
    {
      title: "Custom Website Development",
      description:
        "Build a stunning, responsive website tailored to your business needs. We create modern, user-friendly websites with clean design and seamless user experience.",
      features: [
        "Responsive web design",
        "SEO optimization",
        "Fast loading performance",
        "Mobile-friendly interface",
        "Content management system",
      ],
      icon: (
        <svg
          className="w-12 h-12"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
          />
        </svg>
      ),
      color: "from-blue-600 to-blue-800",
    },
    {
      title: "Web Application Development",
      description:
        "Develop powerful, scalable web applications that solve business challenges. We build custom web apps with modern frameworks and robust architecture.",
      features: [
        "Custom web applications",
        "API development & integration",
        "Database design & management",
        "User authentication systems",
        "Scalable architecture",
      ],
      icon: (
        <svg
          className="w-12 h-12"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
          />
        </svg>
      ),
      color: "from-blue-500 to-blue-700",
    },
    {
      title: "E-commerce Solutions",
      description:
        "Launch your online store with a fully-featured e-commerce platform. We develop secure, user-friendly shopping experiences with payment integration and inventory management.",
      features: [
        "Shopping cart functionality",
        "Payment gateway integration",
        "Inventory management",
        "Order processing system",
        "Secure checkout process",
      ],
      icon: (
        <svg
          className="w-12 h-12"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
          />
        </svg>
      ),
      color: "from-blue-700 to-blue-900",
    },
    {
      title: "Responsive Web Design",
      description:
        "Create beautiful, mobile-first designs that look perfect on all devices. We ensure your website provides an optimal viewing experience across desktops, tablets, and smartphones.",
      features: [
        "Mobile-first approach",
        "Cross-browser compatibility",
        "Touch-friendly interface",
        "Flexible layouts",
        "Optimized images & media",
      ],
      icon: (
        <svg
          className="w-12 h-12"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
          />
        </svg>
      ),
      color: "from-blue-600 to-blue-800",
    },
    {
      title: "Web Maintenance & Support",
      description:
        "Keep your website running smoothly with ongoing maintenance and support services. We provide updates, backups, security patches, and technical assistance.",
      features: [
        "Regular updates & backups",
        "Security monitoring",
        "Performance optimization",
        "Bug fixes & troubleshooting",
        "Technical support",
      ],
      icon: (
        <svg
          className="w-12 h-12"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
      color: "from-blue-500 to-blue-700",
    },
    {
      title: "Digital Transformation",
      description:
        "Transform your business processes with custom digital solutions. We help modernize your operations with web-based systems that improve efficiency and productivity.",
      features: [
        "Process automation",
        "Workflow optimization",
        "Digital strategy consulting",
        "Legacy system integration",
        "Business intelligence tools",
      ],
      icon: (
        <svg
          className="w-12 h-12"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
      color: "from-blue-700 to-blue-900",
    },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `linear-gradient(to right, white 1px, transparent 1px),
                                linear-gradient(to bottom, white 1px, transparent 1px)`,
              backgroundSize: "40px 40px",
            }}
          ></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Our Services
          </h1>
          <p className="text-xl md:text-2xl text-blue-100">
            Comprehensive web development solutions tailored to build and enhance your digital presence
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-4 inline-block">
              What We Offer
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
              Complete Web Development Solutions
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              From design to deployment, we provide end-to-end web development
              services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 border-2 border-blue-100 hover:border-blue-500 transition-all duration-500 hover:shadow-xl hover:-translate-y-2"
              >
                <div
                  className={`w-20 h-20 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}
                >
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <svg
                        className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="inline-block w-full text-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-900 transition-all duration-300"
                >
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 px-4 bg-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
              Additional Services
            </h2>
            <p className="text-gray-600 text-lg">
              We also offer specialized services to meet your unique needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "UI/UX Design",
              "Progressive Web Apps",
              "WordPress Development",
              "Shopify Development",
              "Website Redesign",
              "Landing Pages",
              "Web Analytics",
              "Search Engine Optimization",
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 border border-blue-100 hover:border-blue-500 hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className="text-blue-900 font-semibold">{service}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-900 to-blue-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Contact us today to discuss your web development needs and get a customized
            solution
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-white text-blue-900 font-semibold rounded-lg hover:bg-blue-50 hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Contact Us
            </Link>
            <Link
              href="/about"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg hover:bg-white/20 border border-white/30 transition-all duration-300"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
