import React from "react";

export default function Navbar() {
  return (
    <nav className="w-screen bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md">
      <div className="max-w-screen-xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-white">MinhaLogo</div>

        {/* Links */}
        <ul className="flex gap-8 text-white text-lg font-medium">
          <li><a href="#" className="hover:text-gray-200 transition-colors duration-200">Home</a></li>
          <li><a href="#" className="hover:text-gray-200 transition-colors duration-200">Sobre</a></li>
          <li><a href="#" className="hover:text-gray-200 transition-colors duration-200">Serviços</a></li>
          <li><a href="#" className="hover:text-gray-200 transition-colors duration-200">Contato</a></li>
        </ul>

        {/* Botão Login */}
        <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold shadow-md hover:bg-gray-100 transition-colors duration-200">
          Login
        </button>
      </div>
    </nav>
  );
}