"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";


const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();


  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Handle navbar visibility
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      // Handle background blur effect
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Internships", path: "/internships" },
    { label: "CIT", path: "/cit" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(path);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full rounded-b-3xl md:rounded-full z-50 transition-all duration-300 ease-in-out bg-white/80 backdrop-blur-xl shadow-2xl border-b border-white/40 px-4 py-4
        ${isVisible ? "translate-y-0" : "-translate-y-2"}
        mb-8 md:mb-4
        md:top-4 md:left-1/2 md:w-auto md:transform md:-translate-x-1/2
      `}
    >
      <div className="flex items-center justify-between space-x-4 lg:space-x-8">
        {/* Logo */}
        <Link href="/" className="flex items-center group">
          <span className="text-xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent group-hover:from-blue-500 group-hover:via-purple-500 group-hover:to-indigo-500 transition-all duration-300">
            Shikshart
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 group ${
                isActive(item.path)
                  ? "text-white bg-gradient-to-r from-blue-500/90 to-purple-500/90 shadow-lg backdrop-blur-sm"
                  : "text-gray-700 hover:text-gray-900 hover:bg-gray-100/80"
              }`}
            >
              {item.label}
              {!isActive(item.path) && (
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 transition-all duration-300"></span>
              )}
            </Link>
          ))}
        </div>

        {/* Login/Signup Button */}
        {/*
        <div className="hidden lg:block">
          <button onClick={() => router.push("/auth")} className="relative px-5 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white font-medium rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-lg group overflow-hidden text-sm">
            <span className="relative z-10">Login / Signup</span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
          </button>
        </div>
        */}

        {/* Mobile menu button */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="relative w-8 h-8 rounded-full bg-gray-100/80 hover:bg-gray-200/80 transition-colors duration-200 flex items-center justify-center"
            aria-label="Toggle mobile menu"
          >
            <div className="flex flex-col space-y-1">
              <span
                className={`w-4 h-0.5 bg-gray-700 transition-all duration-300 ${
                  isMobileMenuOpen ? "rotate-45 translate-y-1" : ""
                }`}
              ></span>
              <span
                className={`w-4 h-0.5 bg-gray-700 transition-all duration-300 ${
                  isMobileMenuOpen ? "opacity-0" : ""
                }`}
              ></span>
              <span
                className={`w-4 h-0.5 bg-gray-700 transition-all duration-300 ${
                  isMobileMenuOpen ? "-rotate-45 -translate-y-1" : ""
                }`}
              ></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 mt-2 transition-all duration-300 ease-in-out ${
          isMobileMenuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
      >
        <div className="bg-white/90 backdrop-blur-xl rounded-2xl border border-white/40 shadow-2xl p-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-4 py-3 rounded-full text-base font-medium transition-all duration-200 ${
                isActive(item.path)
                  ? "text-white bg-gradient-to-r from-blue-500/90 to-purple-500/90 shadow-lg"
                  : "text-gray-700 hover:text-gray-900 hover:bg-gray-100/80"
              }`}
            >
              {item.label}
            </Link>
          ))}
          
          {/* Mobile Login Button */}
          {/*
          <div className="pt-2">
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white font-medium rounded-full transition-all duration-300"
            >
              Login / Signup
            </button>
          </div>
          */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;