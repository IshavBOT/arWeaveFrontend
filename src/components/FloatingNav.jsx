import React, { useEffect, useState } from "react";
import { SiSpacex } from "react-icons/si";

const FloatingNav = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Delay to simulate smooth page load
    setTimeout(() => setVisible(true), 150);
  }, []);

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <nav
        className={`flex items-center gap-8 bg-neutral-900/80 backdrop-blur-md border border-neutral-700 rounded-xl px-8 py-3 shadow-lg transition-all duration-700 ease-out ${
          visible
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-4 scale-95"
        }`}
      >
        {/* Logo */}
        <SiSpacex className="text-2xl text-white hover:scale-110 transition-transform duration-300 flex-shrink-0" />

        {/* Links */}
        <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 whitespace-nowrap flex-shrink-0">
          Home
        </a>
        <a href="#upload" className="text-gray-300 hover:text-white transition-colors duration-300 whitespace-nowrap flex-shrink-0">
          Upload
        </a>
        <a href="#control-panel" className="text-gray-300 hover:text-white transition-colors duration-300 whitespace-nowrap flex-shrink-0">
          Control Panel
        </a>
        <a href="#explore" className="text-gray-300 hover:text-white transition-colors duration-300 whitespace-nowrap flex-shrink-0">
          Explore
        </a>
        <a href="#explore" className="text-gray-300 hover:text-white transition-colors duration-300 whitespace-nowrap flex-shrink-0">
          Transactions
        </a>

        {/* Button scrolls to schedule */}
        <button
          onClick={() =>
            document.getElementById("launch-schedule")?.scrollIntoView({
              behavior: "smooth",
            })
          }
          className="ml-2 px-5 py-1 rounded-full border border-gray-500 text-gray-200 font-medium hover:bg-white hover:text-black transition-all duration-300 whitespace-nowrap flex-shrink-0"
        >
          Wallet
        </button>
      </nav>
    </div>
  );
};

export default FloatingNav;
