import React, { useState, useEffect } from 'react';
import { Rocket } from 'lucide-react';

export const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="crystal-header-wrapper fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-6xl px-4">
      <header className="crystal-header flex items-center justify-between gap-5 p-[18px_25px] rounded-2xl bg-white/[0.08] backdrop-blur-[12px] border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
        
        {/* Logo */}
        <a className="logo flex items-center space-x-3" href="#">
          <div className="w-[70px] h-[70px] bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
            <Rocket className="w-8 h-8 text-white" />
          </div>
          <span className="text-2xl font-bold text-white hidden sm:block">
            AgenticAI
          </span>
        </a>

        {/* Animated Hamburger */}
        <button 
          className={`hamburger lg:hidden flex flex-col justify-between w-6 h-[18px] bg-none border-none cursor-pointer p-0 ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle Menu"
        >
          <span className={`block h-[3px] bg-white rounded-sm transition-all duration-300 ease-out ${isMobileMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`}></span>
          <span className={`block h-[3px] bg-white rounded-sm transition-all duration-300 ease-out ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block h-[3px] bg-white rounded-sm transition-all duration-300 ease-out ${isMobileMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}></span>
        </button>

        {/* Navigation */}
        <nav className="hidden lg:block">
          <div className="nav-links flex gap-[18px] items-center">
            <a href="#" className="text-white/90 no-underline py-2 px-3 font-semibold rounded-[10px] transition-all duration-300 ease-out hover:bg-white/[0.05] hover:text-[#39ff14] hover:-translate-y-0.5">
              Home
            </a>
            <a href="#pricing" className="text-white/90 no-underline py-2 px-3 font-semibold rounded-[10px] transition-all duration-300 ease-out hover:bg-white/[0.05] hover:text-[#39ff14] hover:-translate-y-0.5">
              Price
            </a>
            <a href="#resources" className="text-white/90 no-underline py-2 px-3 font-semibold rounded-[10px] transition-all duration-300 ease-out hover:bg-white/[0.05] hover:text-[#39ff14] hover:-translate-y-0.5">
              Resources
            </a>
          </div>
        </nav>

        {/* Login & Signup */}
        <div className="auth-buttons hidden lg:flex gap-3">
          <a 
            href="#" 
            className="login-btn bg-transparent text-white/90 border border-white/[0.08] rounded-[10px] py-2.5 px-3.5 font-semibold no-underline transition-all duration-300 hover:bg-white/[0.05] hover:border-[#39ff14] hover:shadow-[0_0_8px_rgba(57,255,20,0.6)]"
          >
            Login
          </a>
          <a 
            href="#" 
            className="signup-btn bg-[#39ff14] text-black rounded-[10px] py-2.5 px-3.5 font-semibold no-underline shadow-[0_6px_18px_rgba(126,231,135,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(126,231,135,0.4)]"
          >
            Sign Up
          </a>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 mt-3 bg-white/[0.03] backdrop-blur-lg rounded-xl border border-white/10 p-4">
            <div className={`nav-links flex flex-col gap-2 w-full ${isMobileMenuOpen ? 'show' : ''}`}>
              <a href="#" className="text-white/90 no-underline py-2 px-3 font-semibold rounded-[10px] transition-all duration-300">Home</a>
              <a href="#pricing" className="text-white/90 no-underline py-2 px-3 font-semibold rounded-[10px] transition-all duration-300">Price</a>
              <a href="#resources" className="text-white/90 no-underline py-2 px-3 font-semibold rounded-[10px] transition-all duration-300">Resources</a>
              
              {/* Mobile Auth Buttons */}
              <div className="flex flex-col gap-2 pt-4 border-t border-white/20 mt-4">
                <a 
                  href="#" 
                  className="login-btn bg-transparent text-white/90 border border-white/[0.08] rounded-[10px] py-2.5 px-3.5 font-semibold no-underline text-center"
                >
                  Login
                </a>
                <a 
                  href="#" 
                  className="signup-btn bg-[#39ff14] text-black rounded-[10px] py-2.5 px-3.5 font-semibold no-underline text-center"
                >
                  Sign Up
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </div>
  );
};