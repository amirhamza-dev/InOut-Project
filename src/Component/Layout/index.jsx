

import React, { useState } from "react";
import { Outlet } from "react-router";
import { GoSidebarCollapse } from "react-icons/go";
import Sidebar from "../Sidebar";          
import CreateAccount from "../CreateAccount"; 
const Layout = () => {
  const [open, setOpen] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex relative">
      {/* SIDEBAR */}
      <div
        className={`transition-all duration-300 ${
          open ? "w-[320px]" : "w-0 overflow-hidden"
        }`}
      >
        <Sidebar onPlusClick={() => setIsModalOpen(true)} />
      </div>

      {/* MAIN */}
      <div className="flex-1">
        {/* TOP BAR */}
        <div className="bg-white shadow-sm p-3 flex items-center gap-5">
          <GoSidebarCollapse
            onClick={() => setOpen(!open)}
            className="text-2xl cursor-pointer"
          />
          <span className="text-gray-800 font-bold">Daily Ledger</span>
        </div>

        {/* PAGE */}
        <div className="p-4">
          <Outlet />
        </div>
      </div>

      {/* ✅ MODAL HERE (GLOBAL) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/10 backdrop-blur-sm">
          <div className="relative w-full max-w-md mx-4">
            
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-black"
            >
              ✕
            </button>

            <CreateAccount onClose={() => setIsModalOpen(false)} />
          </div>

          {/* overlay click */}
          <div
            className="absolute inset-0 -z-10"
            onClick={() => setIsModalOpen(false)}
          />
        </div>
      )}
    </div>
  );
};

export default Layout;