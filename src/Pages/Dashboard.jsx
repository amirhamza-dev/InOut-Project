
import React, { useState } from "react";
import { MdArrowCircleUp } from "react-icons/md";
import { CiCirclePlus, CiWallet } from "react-icons/ci";
import { Link } from "react-router";
import SummaryBox from "../Component/Summarybox";




const Dashboard = () => {
    const [active, setActive] = useState("all");

  return (

    // Shubarna
    <div className="px-6  min-h-screen">
 
      <div className="flex justify-between items-center mt-10 mb-4">
        <div className="text-xs font-bold text-gray-400"> TOTAL SUMMARY</div>

        {/* FILTER BUTTONS */}
        <div className="flex p-1.5 bg-white rounded gap-2 ">
          <button
            onClick={() => setActive("all")}
            className={`text-xs px-4 py-2 rounded font-bold transition cursor-pointer 
          ${active === "all" ? "bg-black text-white" : "bg-gray-100 text-gray-500"}`}
          >
            ALL ACCOUNTS
          </button>

          <button
            onClick={() => setActive("active")}
            className={`text-xs px-4 py-2 rounded font-bold transition cursor-pointer 
          ${active === "active" ? "bg-black text-white" : "bg-gray-100 text-gray-500"}`}
          >
            ACTIVE ACCOUNTS
          </button>
        </div>


        
      </div>


      {/* Summary Box*/}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SummaryBox
          icon={<MdArrowCircleUp />}
          title="Total In"
          amount="TK 0.00"
          type="in"
        />

        <SummaryBox
          icon={<MdArrowCircleUp />}
          title="Total Out"
          amount="TK 0.00"
          type="out"
        />

        <SummaryBox
          icon={<CiWallet />}
          title="Net Balance"
          amount="TK 0.00"
          type="balance"
        />

        {/* title and New Entry button */}
        <div className="pt-10 flex justify-between col-span-1 md:col-span-3 w-full">
          <div className="flex gap-2 justify-center items-center">
            <p className="text-lg md:text-xl font-bold text-gray-800">
              savings
            </p>
            <span className="text-[9px] md:text-[12px] text-gray-400 px-1 rounded-md bg-gray-200">
              SAVINGS
            </span>
          </div>
          <div>
            <Link
              to="/"
              className="flex gap-1 items-center px-3 py-2 md:px-4 md:py-2.5 bg-black text-white text-[10px] md:text-sm rounded cursor-pointer"
            >
              <CiCirclePlus className="text-sm md:text-lg" />
              NEW ENTRY
            </Link>
          </div>
        </div>

        {/* Table*/}
        <div className="col-span-1 md:col-span-3">
          <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
            <div className="bg-gray-100 text-gray-500 text-xs md:text-sm font-medium px-4 py-3">
              <ul className="grid grid-cols-4 list-none p-0">
                <li><Link to="/">DATE</Link></li>
                <li><Link to="/">RECEIVED</Link></li>
                <li><Link to="/">SPENT</Link></li>
                <li><Link to="/">REMARK</Link></li>
              </ul>
            </div>

            <div className="flex items-center justify-center h-32 text-gray-400 text-sm">
              No transactions recorded.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;