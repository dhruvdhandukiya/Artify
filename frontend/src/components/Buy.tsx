import React from 'react';
import { motion } from 'framer-motion';
import { User, MapPin, Calendar, ArrowLeft } from 'lucide-react';

const Buy = () => {
  // Hardcoded data for demonstration without a router
  const artwork = {
    id: 1,
    title: "NEON DREAMS",
    price: "$2,500",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=600&fit=crop",
    description: "A captivating piece exploring the subconscious mind through a vibrant, glitch-infused neon cityscape. Created using a mix of digital painting and algorithmic art."
  };
  const artist = {
    id: 1,
    name: "MAYA STORM",
    location: "TOKYO, JAPAN",
    specialty: "DIGITAL ABSTRACT",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-lime-300 p-6"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Back Button (This would ideally navigate back) */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <button
            onClick={() => alert("This button would navigate back")}
            className="inline-flex items-center space-x-2 bg-white border-3 border-black px-6 py-3 font-black text-black uppercase tracking-wider hover:bg-gray-200 hover:translate-x-1 hover:-translate-y-1 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>BACK TO COMMUNITY</span>
          </button>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] grid grid-cols-1 lg:grid-cols-2 gap-12"
        >
          {/* Artwork & Artist Info */}
          <div className="space-y-8">
            <div className="relative border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <img src={artwork.image} alt={artwork.title} className="w-full h-[500px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h1 className="text-4xl font-black uppercase">{artwork.title}</h1>
                <p className="text-2xl font-bold mt-2">{artwork.price}</p>
              </div>
            </div>

            <div className="border-3 border-black p-6 bg-gray-100 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h2 className="text-2xl font-black uppercase mb-4">ARTIST: {artist.name}</h2>
              <div className="flex items-center space-x-4 text-black font-bold uppercase">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>{artist.specialty}</span>
                </div>
                <div className="w-2 h-2 bg-black"></div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>{artist.location}</span>
                </div>
              </div>
            </div>

            <div className="border-3 border-black p-6 bg-yellow-100 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h2 className="text-2xl font-black uppercase mb-4">DESCRIPTION</h2>
              <p className="text-black font-bold leading-relaxed">{artwork.description}</p>
            </div>
          </div>

          {/* Billing Details Form */}
          <div className="border-3 border-black p-6 bg-gray-100 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <h2 className="text-2xl font-black uppercase mb-6 text-center">BILLING DETAILS</h2>
            <form className="space-y-6">
              <div>
                <label htmlFor="fullName" className="block text-black font-bold uppercase mb-2">FULL NAME</label>
                <input
                  type="text"
                  id="fullName"
                  className="w-full p-3 border-3 border-black bg-white font-bold uppercase placeholder-gray-500 focus:outline-none focus:bg-yellow-200 transition-colors duration-200"
                  placeholder="JOHN DOE"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-black font-bold uppercase mb-2">EMAIL ADDRESS</label>
                <input
                  type="email"
                  id="email"
                  className="w-full p-3 border-3 border-black bg-white font-bold uppercase placeholder-gray-500 focus:outline-none focus:bg-yellow-200 transition-colors duration-200"
                  placeholder="YOUR@EMAIL.COM"
                  required
                />
              </div>
              <div>
                <label htmlFor="address" className="block text-black font-bold uppercase mb-2">SHIPPING ADDRESS</label>
                <textarea
                  id="address"
                  rows={3}
                  className="w-full p-3 border-3 border-black bg-white font-bold uppercase placeholder-gray-500 focus:outline-none focus:bg-yellow-200 transition-colors duration-200"
                  placeholder="STREET, CITY, STATE, ZIP"
                  required
                ></textarea>
              </div>
              <div>
                <label htmlFor="card" className="block text-black font-bold uppercase mb-2">CARD NUMBER</label>
                <input
                  type="text"
                  id="card"
                  className="w-full p-3 border-3 border-black bg-white font-bold uppercase placeholder-gray-500 focus:outline-none focus:bg-yellow-200 transition-colors duration-200"
                  placeholder="XXXX XXXX XXXX XXXX"
                  required
                />
              </div>
              <div className="flex space-x-4">
                <div className="flex-1">
                  <label htmlFor="expiry" className="block text-black font-bold uppercase mb-2">EXPIRY</label>
                  <input
                    type="text"
                    id="expiry"
                    className="w-full p-3 border-3 border-black bg-white font-bold uppercase placeholder-gray-500 focus:outline-none focus:bg-yellow-200 transition-colors duration-200"
                    placeholder="MM/YY"
                    required
                  />
                </div>
                <div className="flex-1">
                  <label htmlFor="cvc" className="block text-black font-bold uppercase mb-2">CVC</label>
                  <input
                    type="text"
                    id="cvc"
                    className="w-full p-3 border-3 border-black bg-white font-bold uppercase placeholder-gray-500 focus:outline-none focus:bg-yellow-200 transition-colors duration-200"
                    placeholder="CVC"
                    required
                  />
                </div>
              </div>
              <div className="flex justify-center pt-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white border-4 border-black font-black px-12 py-6 text-xl uppercase tracking-wider shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:translate-x-2 hover:-translate-y-2 transition-all duration-300"
                  type="submit"
                >
                  COMPLETE PURCHASE
                </motion.button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Buy;