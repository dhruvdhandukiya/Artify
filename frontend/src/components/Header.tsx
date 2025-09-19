import React, { useState } from 'react';
import { Menu, X, User, Settings, LogOut, Folder, BarChart3, ChevronDown, Bell, Search, Plus, Heart, MessageCircle, TrendingUp } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  return (
    <nav className="bg-yellow-300 border-b-3 border-black sticky top-0 z-50 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <a href="/" className="flex items-center space-x-4 group cursor-pointer">
            <div className="relative transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 ease-out">
              <div className="w-12 h-12 bg-red-500 border-3 border-black rounded-none flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-300">
                <span className="text-white text-2xl animate-bounce">🎨</span>
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-lime-400 border-2 border-black rounded-none animate-pulse"></div>
            </div>
            <div className="transform group-hover:scale-105 transition-all duration-300">
              <h1 className="text-2xl font-black text-black tracking-tighter hover:tracking-wide transition-all duration-500 transform hover:skew-x-3">
                ARTIFY
              </h1>
              <p className="text-xs font-black text-black uppercase tracking-wider -mt-1 opacity-70">
                CREATIVE HUB
              </p>
            </div>
          </a>

          {/* Main Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {['EXPLORE', 'COMMUNITY', 'ABOUT'].map((item, index) => (
              <a 
                key={item}
                href="#" 
                className="group relative px-6 py-3 bg-white border-3 border-black font-black text-black uppercase tracking-wider hover:bg-cyan-400 hover:translate-x-1 hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 active:translate-x-0 active:translate-y-0 active:shadow-none text-sm"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="flex items-center space-x-1">
                  {item === 'EXPLORE' && <Search className="w-4 h-4" />}
                  {item === 'COMMUNITY' && <MessageCircle className="w-4 h-4" />}
                  <span>{item}</span>
                </span>
                <div className="absolute inset-0 bg-magenta-500 -z-10 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-200 border-3 border-black"></div>
              </a>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-5">
            {/* Dashboard Components (Always Visible) */}
            {isLoggedIn && (
              <div className="hidden xl:flex items-center space-x-5 animate-slideInRight">
                <div className="flex items-center space-x-4 px-5 py-3 bg-white border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:-translate-y-1 transition-all duration-200">
                  <div className="flex items-center space-x-2 animate-pulse">
                    <TrendingUp className="w-4 h-4 text-green-600 animate-bounce" />
                    <span className="text-sm font-black text-black">1.2K</span>
                    <span className="text-xs font-bold text-black uppercase">VIEWS</span>
                  </div>
                  <div className="w-px h-6 bg-black"></div>
                  <div className="flex items-center space-x-2 animate-pulse">
                    <Heart className="w-4 h-4 text-red-600 animate-ping" />
                    <span className="text-sm font-black text-black">89</span>
                    <span className="text-xs font-bold text-black uppercase">LIKES</span>
                  </div>
                </div>
                <button className="relative p-3 bg-orange-400 border-3 border-black hover:bg-red-500 transform hover:scale-110 hover:rotate-6 transition-all duration-300 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                  <Bell className="w-5 h-5 text-black animate-swing" />
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-black border-2 border-black flex items-center justify-center animate-bounce">3</span>
                </button>
              </div>
            )}

            {/* Create Portfolio CTA */}
            <button className="group relative overflow-hidden bg-gradient-to-r from-purple-500 to-pink-500 border-3 border-black font-black text-white px-6 py-3 uppercase tracking-wider shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:-translate-y-1 transition-all duration-300 active:translate-x-0 active:translate-y-0 active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transform hover:scale-105 hover:rotate-1 text-sm">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-center space-x-2 animate-pulse">
                <Plus className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                <span className="group-hover:animate-bounce">CREATE PORTFOLIO</span>
              </div>
            </button>

            {/* Authentication Section */}
            {!isLoggedIn ? (
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => setIsLoggedIn(true)}
                  className="bg-white border-3 border-black text-black font-black px-6 py-3 uppercase tracking-wider hover:bg-cyan-300 hover:translate-x-1 hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 active:translate-x-0 active:translate-y-0 active:shadow-none text-sm"
                >
                  LOGIN
                </button>
                <button 
                  onClick={() => setIsLoggedIn(true)}
                  className="bg-black text-white border-3 border-black font-black px-6 py-3 uppercase tracking-wider hover:bg-gray-800 hover:translate-x-1 hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] transition-all duration-200 active:translate-x-0 active:translate-y-0 active:shadow-none text-sm"
                >
                  SIGN UP
                </button>
                <button
                  onClick={() => setIsLoggedIn(true)}
                  className="bg-blue-500 text-white border-3 border-black font-black px-5 py-3 text-sm uppercase tracking-wider hover:bg-blue-600 hover:translate-x-1 hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 transform hover:rotate-3"
                >
                  DEMO
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                {/* Profile Section */}
                <div className="relative">
                  <button
                    onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                    className="flex items-center space-x-3 p-3 bg-white border-3 border-black hover:bg-lime-300 hover:translate-x-1 hover:-translate-y-1 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 group"
                  >
                    <div className="relative">
                      <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] group-hover:rotate-6 transition-transform duration-300">
                        <span className="text-white text-sm font-black">JD</span>
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-black animate-pulse"></div>
                    </div>
                    <div className="hidden md:block text-left">
                      <p className="text-xs font-black text-black uppercase">JOHN DOE</p>
                      <p className="text-xs font-bold text-black uppercase opacity-70">ARTIST</p>
                    </div>
                    <ChevronDown className="w-4 h-4 text-black group-hover:rotate-180 transition-transform duration-300" />
                  </button>

                  {/* Profile Dropdown */}
                  {isProfileDropdownOpen && (
                    <div className="absolute right-0 mt-3 w-72 bg-white border-3 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] z-50 animate-slideInDown">
                      <div className="px-4 py-3 bg-yellow-300 border-b-3 border-black">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 border-3 border-black flex items-center justify-center transform rotate-3">
                            <span className="text-white font-black text-sm">JD</span>
                          </div>
                          <div>
                            <p className="font-black text-black text-sm uppercase">JOHN DOE</p>
                            <p className="text-xs font-bold text-black uppercase opacity-70">JOHN@ARTIFY.COM</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="py-2">
                        {[
                          { icon: Folder, title: 'MY PORTFOLIO', desc: 'MANAGE ARTWORKS', color: 'hover:bg-cyan-300' },
                          { icon: BarChart3, title: 'DASHBOARD', desc: 'ANALYTICS & INSIGHTS', color: 'hover:bg-pink-300' },
                          { icon: Settings, title: 'SETTINGS', desc: 'ACCOUNT PREFS', color: 'hover:bg-lime-300' }
                        ].map((item, index) => (
                          <a 
                            key={item.title}
                            href="#" 
                            className={`flex items-center px-4 py-3 text-black ${item.color} hover:translate-x-2 transition-all duration-200 border-b-2 border-black group`}
                            style={{ animationDelay: `${index * 100}ms` }}
                          >
                            <item.icon className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform duration-300" />
                            <div>
                              <p className="font-black text-sm uppercase">{item.title}</p>
                              <p className="text-xs font-bold uppercase opacity-70">{item.desc}</p>
                            </div>
                          </a>
                        ))}
                      </div>
                      
                      <div className="border-t-3 border-black">
                        <button 
                          onClick={() => setIsLoggedIn(false)}
                          className="flex items-center w-full px-4 py-3 text-black bg-red-300 hover:bg-red-500 hover:translate-x-2 transition-all duration-200 group font-black uppercase"
                        >
                          <LogOut className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform duration-300" />
                          <span className="text-sm">SIGN OUT</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
                
                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="bg-red-500 text-white border-3 border-black font-black px-5 py-3 text-sm uppercase tracking-wider hover:bg-red-600 hover:translate-x-1 hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 transform hover:rotate-3"
                >
                  DEMO OUT
                </button>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-3 bg-white border-3 border-black hover:bg-magenta-400 hover:translate-x-1 hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-200"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5 text-black transform rotate-180 transition-transform duration-300" />
              ) : (
                <Menu className="w-5 h-5 text-black group-hover:rotate-90 transition-transform duration-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t-3 border-black py-6 bg-white animate-slideInDown">
            <div className="space-y-4">
              {['HOME', 'EXPLORE', 'COMMUNITY', 'ABOUT'].map((item, index) => (
                <a 
                  key={item}
                  href="#" 
                  className="flex items-center space-x-3 text-black hover:text-white font-black py-2.5 hover:bg-black hover:translate-x-2 transition-all duration-200 uppercase tracking-wider border-b-2 border-black text-sm"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {item === 'EXPLORE' && <Search className="w-4 h-4" />}
                  {item === 'COMMUNITY' && <MessageCircle className="w-4 h-4" />}
                  <span>{item}</span>
                </a>
              ))}

              {!isLoggedIn && (
                <div className="pt-4 space-x-4 border-t-3 border-black">
                  <button 
                    onClick={() => setIsLoggedIn(true)}
                    className="w-full text-left bg-white border-3 border-black text-black font-black py-2.5 px-4 uppercase tracking-wider hover:bg-cyan-300 hover:translate-x-2 transition-all duration-200 text-sm"
                  >
                    LOGIN
                  </button>
                  <button 
                    onClick={() => setIsLoggedIn(true)}
                    className="w-full bg-black text-white border-3 border-black font-black py-2.5 px-4 uppercase tracking-wider hover:bg-gray-800 hover:translate-x-2 transition-all duration-200 text-sm mt-3"
                  >
                    SIGN UP
                  </button>
                </div>
              )}

              {isLoggedIn && (
                <div className="pt-4 space-y-4 border-t-3 border-black">
                  <div className="flex items-center justify-between p-3 bg-yellow-300 border-3 border-black">
                    <div className="flex items-center space-x-3">
                      <TrendingUp className="w-5 h-5 text-green-600 animate-bounce" />
                      <span className="text-sm font-black">1.2K VIEWS</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Heart className="w-5 h-5 text-red-600 animate-ping" />
                      <span className="text-sm font-black">89 LIKES</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* <style jsx>{`
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        @keyframes slideInDown {
          from {
            transform: translateY(-100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        @keyframes swing {
          0%, 100% { transform: rotate(0deg); }
          20% { transform: rotate(15deg); }
          40% { transform: rotate(-10deg); }
          60% { transform: rotate(5deg); }
          80% { transform: rotate(-5deg); }
        }
        
        .animate-slideInRight {
          animation: slideInRight 0.5s ease-out;
        }
        
        .animate-slideInDown {
          animation: slideInDown 0.3s ease-out;
        }
        
        .animate-swing {
          animation: swing 2s ease-in-out infinite;
        }
      `}</style> */}
    </nav>
  );
};

export default Navbar;