import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
} from "@heroicons/react/24/outline";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productDropdownOpen, setProductDropdownOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Web-Vr", path: "/about" },
    { name: "Products", path: "/products" }, // not direct link; dropdown
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8">
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/" className="flex items-center space-x-2">
            <img
              alt="Company Logo"
              src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
              className="h-8 w-auto"
            />
            <span className="text-indigo-600 font-semibold text-lg">
              TechBuild
            </span>
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex lg:space-x-8 items-center relative">
          {navItems.map((item) => {
            if (item.name === "Products") {
              return (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setProductDropdownOpen(true)}
                  onMouseLeave={() => setProductDropdownOpen(false)}
                >
                  <button className="flex items-center text-sm font-medium text-gray-700 hover:text-indigo-600 focus:outline-none">
                    Products
                    <ChevronDownIcon className="ml-1 h-4 w-4" />
                  </button>

                  {/* Dropdown */}
                  {productDropdownOpen && (
                    <div className="absolute left-0 mt-2 w-40 bg-white shadow-lg border border-gray-200 rounded-md">
                      <Link
                        to="/hardware"
                        className="block px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
                      >
                        Hardware
                      </Link>
                      <Link
                        to="/paints"
                        className="block px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
                      >
                        Paints
                      </Link>
                    </div>
                  )}
                </div>
              );
            } else {
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `text-sm font-medium ${
                      isActive
                        ? "text-indigo-600 border-b-2 border-indigo-600 pb-1"
                        : "text-gray-700 hover:text-indigo-600"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              );
            }
          })}
        </div>

       

        {/* Mobile menu button */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-gray-700 hover:text-indigo-600"
          >
            {mobileMenuOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-md">
          <div className="flex flex-col px-6 py-4 space-y-4">
            <NavLink
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-700 hover:text-indigo-600 font-medium"
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-700 hover:text-indigo-600 font-medium"
            >
              About
            </NavLink>

            {/* Products Accordion */}
            <div>
              <button
                onClick={() => setProductDropdownOpen(!productDropdownOpen)}
                className="flex justify-between items-center w-full text-gray-700 font-medium hover:text-indigo-600"
              >
                Products
                <ChevronDownIcon
                  className={`h-5 w-5 transition-transform ${
                    productDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {productDropdownOpen && (
                <div className="ml-4 mt-2 space-y-2">
                  <Link
                    to="/hardware"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-gray-700 hover:text-indigo-600"
                  >
                    Hardware
                  </Link>
                  <Link
                    to="/paints"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-gray-700 hover:text-indigo-600"
                  >
                    Paints
                  </Link>
                </div>
              )}
            </div>

            <NavLink
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-700 hover:text-indigo-600 font-medium"
            >
              Contact Us
            </NavLink>

            {/* Search and Cart on Mobile */}
            <div className="flex items-center space-x-4 mt-4">
              <button className="p-2 text-gray-400 hover:text-gray-500">
                <MagnifyingGlassIcon className="h-6 w-6" />
              </button>
              <button className="flex items-center p-2 text-gray-400 hover:text-gray-500">
                <ShoppingBagIcon className="h-6 w-6" />
                <span className="ml-1 text-sm font-medium text-gray-700">
                  0
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
