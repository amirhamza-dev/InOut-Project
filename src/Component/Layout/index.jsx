import { Link } from "react-router";
import React, { useState } from "react";
import { Outlet } from "react-router";
import { GoSidebarCollapse, GoSidebarExpand } from "react-icons/go"; 
import Sidebar from "../Sidebar";
import CreateAccount from "../CreateAccount";

const Layout = () => {
  const [open, setOpen] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex relative min-h-screen">
      {/* SIDEBAR */}
      <div
        className={`transition-all duration-300 border-r border-gray-100 ${
          open ? "w-[320px]" : "w-0 overflow-hidden"
        }`}
      >
        <Sidebar onPlusClick={() => setIsModalOpen(true)} />
      </div>

      {/* MAIN */}
      <div className="flex-1 transition-all duration-300">
        {/* TOP BAR */}
        <div className="bg-white shadow-sm p-3 flex items-center gap-4 h-[64px]">
          {/* TOGGLE BUTTON */}
          <div onClick={() => setOpen(!open)} className="cursor-pointer text-2xl text-gray-600">
            {open ? <GoSidebarCollapse /> : <GoSidebarExpand />}
          </div>

          <div className="flex items-center">
            {open ? (
              <span className="text-gray-800 font-bold transition-all duration-300">
                Daily Ledger
              </span>
            ) : (
              <Link to="/" className="animate-in fade-in duration-500">
                <img 
                  src="/logo.png" 
                  alt="logo" 
                  className="h-40 w-auto object-contain" 
                />
              </Link>
            )}
          </div>
        </div>

        {/* PAGE */}
        <div className="p-4">
          <Outlet />
        </div>
      </div>

      {/* ✅ MODAL GLOBAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/10 backdrop-blur-[4px]">
          <div className="relative w-full max-w-md mx-4">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-black z-10"
            >
              ✕
            </button>
            <CreateAccount onClose={() => setIsModalOpen(false)} />
          </div>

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