import React from "react";
import logo from "./logo.png";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between py-2 px-8">
      <img className="h-15 w-15 rounded-full" src={logo} alt="logo"></img>
      <div className="flex items-center justify-between gap-16">
        <h4 className="bg-black hover:bg-black/30 hover:shadow-sm text-white py-2 px-4 rounded-full uppercase">
          Get Started
        </h4>
        <h4 className="bg-black hover:bg-black/30 hover:shadow-sm text-white py-2 px-4 rounded-full uppercase">
          Features
        </h4>
        <h4 className="bg-black hover:bg-black/30 hover:shadow-sm text-white py-2 px-4 rounded-full uppercase">
          Pricing
        </h4>
        <h4 className="bg-black hover:bg-black/30 hover:shadow-sm text-white py-2 px-4 rounded-full uppercase">
          Security
        </h4>
        <h4 className="bg-black hover:bg-black/30 hover:shadow-sm text-white py-2 px-4 rounded-full uppercase">
          Resources
        </h4>
        <button className="bg-gray-200 hover:bg-gray-300 border border-gray-200 active:border-black text-black font-bold py-3 px-4 rounded-full uppercase tracking-widest text-xs">
          Digital banking platform
        </button>
      </div>
    </div>
  );
};

export default Navbar;
