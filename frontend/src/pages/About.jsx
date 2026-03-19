import React from 'react';
import { Users, Target, Award, Heart } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Award,
      title: "Quality First",
      description: "We use only the freshest ingredients to craft every burger and shake with perfection."
    },
    {
      icon: Heart,
      title: "Made with Love",
      description: "Every item is prepared with passion and care, ensuring the best taste in every bite."
    },
    {
      icon: Users,
      title: "Community Focus",
      description: "We're proud to serve our local community and create a welcoming space for everyone."
    },
    {
      icon: Target,
      title: "Customer Satisfaction",
      description: "Your happiness is our success. We strive to exceed expectations with every order."
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative h-96 mb-16">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://customer-assets.emergentagent.com/job_beansburger/artifacts/igs0crfs_IMG_20260319_215716.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
        </div>
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">About Us</h1>
            <div className="w-24 h-1 bg-orange-500 mx-auto mb-6"></div>
            <p className="text-xl md:text-2xl max-w-2xl mx-auto">
              Serving juicy burgers, bold coffees, and good vibes since day one!
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="w-20 h-1 bg-orange-600 mb-6"></div>
            <p className="text-gray-700 text-lg mb-4 leading-relaxed">
              Burger Beans Café started with a simple dream - to create the perfect hangout spot where friends and families could enjoy delicious, affordable food in a warm, welcoming atmosphere.
            </p>
            <p className="text-gray-700 text-lg mb-4 leading-relaxed">
              What began as a small street-food venture has grown into a beloved local café, known for our signature burgers, creamy shakes, and the infectious energy that fills our space.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              We believe that great food doesn't have to be expensive, and every meal should be an experience worth sharing. That's why we pour our hearts into every burger we flip and every shake we blend.
            </p>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://customer-assets.emergentagent.com/job_beansburger/artifacts/of1igvlu_IMG_20260319_215701.jpg"
              alt="Our Food"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gradient-to-b from-orange-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <div className="w-24 h-1 bg-orange-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-orange-600 mb-2">500+</div>
              <div className="text-gray-600 font-medium">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-orange-600 mb-2">50+</div>
              <div className="text-gray-600 font-medium">Menu Items</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-orange-600 mb-2">5★</div>
              <div className="text-gray-600 font-medium">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-orange-600 mb-2">100%</div>
              <div className="text-gray-600 font-medium">Fresh Ingredients</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-orange-600 to-orange-700 rounded-3xl p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Visit Us for a Bite & a Sip!
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Experience the Burger Beans difference. We're waiting to serve you!
          </p>
          <a
            href="/order"
            className="inline-block px-8 py-4 bg-white text-orange-600 hover:bg-orange-50 font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            Order Now
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;
