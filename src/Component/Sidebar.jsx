// import React, { useState } from "react";

// import {
//   LuBookLock,
//   LuTrash2,
//   LuPencilLine,
//   LuCheck,
//   LuX,
// } from "react-icons/lu";
// import { PiSignInBold } from "react-icons/pi";
// import { Link } from "react-router";
// import { useAccounts } from "./AccountContext";

// const Sidebar = ({ onPlusClick }) => {
//   const { accounts, deleteAccount, updateAccount } = useAccounts();

//   const [editingId, setEditingId] = useState(null);
//   const [editValue, setEditValue] = useState("");

//   const handleEditClick = (acc) => {
//     setEditingId(acc.id);
//     setEditValue(acc.userName);
//   };

//   const handleSave = (acc) => {
//     if (editValue.trim() !== "") {
//       updateAccount({ ...acc, userName: editValue });
//     }
//     setEditingId(null);
//   };

//   return (
//     // Subarna

//     // <div className="container max-w-[320px]">
//     <div className="bg-white py-4 px-4 shadow-sm  min-h-screen">
//       {/* LOGO */}
//       <Link className="flex items-center justify-center shadow p-2 rounded" to="/">
//         <img src="/logo.png" alt="logo" className="h-20 w-60 object-cover" />
//       </Link>

//       <p className="text-center mt-7 text-xs text-gray-400 font-bold mb-8">
//         DAILY LEDGER
//       </p>


//       {/* <div>
//           <Link className="shadow-sm mt-4 flex items-center rounded-lg justify-center" to="/">
//             <img src="/logo.png" alt="logo" className="h-15 md:h-25 w-60 object-cover" />
//           </Link>
//           <p className="text-center mt-4 text-xs text-gray-400 font-bold mb-8 uppercase tracking-widest">
//             Daily Ledger
//           </p>
//         </div> */}
//       <div className="flex items-center justify-between pt-4 mb-4 border-b pb-2">
//         <p className="text-[14px] text-gray-400 font-bold uppercase">
//           Accounts
//         </p>
//         <button
//           onClick={onPlusClick}
//           className=" text-xl text-gray-500 font-bold px-2.5 shadow cursor-pointer hover:text-black transition-colors "
//         >
//           +
//         </button>
//       </div>
//       <div className="flex-1 space-y-1 overflow-y-auto">
//         {accounts.length > 0 ? (
//           accounts.map((acc) => (
//             <div
//               key={acc.id}
//               className="group flex items-center justify-between p-2 rounded hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all"
//             >
//               {editingId === acc.id ? (
//                 <div className="flex items-center gap-1 w-full animate-in fade-in duration-200">
//                   <input
//                     type="text"
//                     value={editValue}
//                     onChange={(e) => setEditValue(e.target.value)}
//                     className="flex-1 text-sm border-b border-black outline-none bg-transparent uppercase font-semibold"
//                     autoFocus
//                   />
//                   <button
//                     onClick={() => handleSave(acc)}
//                     className="text-green-600"
//                   >
//                     <LuCheck size={14} />
//                   </button>
//                   <button
//                     onClick={() => setEditingId(null)}
//                     className="text-red-500"
//                   >
//                     <LuX size={14} />
//                   </button>
//                 </div>
//               ) : (
//                 <>
//                   <div className="flex flex-col">
//                     <span className="text-sm font-semibold text-gray-700 uppercase">
//                       {acc.userName}
//                     </span>
//                     <span className="text-[9px] text-gray-400 font-bold uppercase">
//                       {acc.category}
//                     </span>
//                   </div>

//                   <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
//                     <button
//                       onClick={() => handleEditClick(acc)}
//                       className="text-gray-400 hover:text-blue-600 transition-colors"
//                     >
//                       <LuPencilLine size={16} />
//                     </button>
//                     <button
//                       onClick={() => deleteAccount(acc.id)}
//                       className="text-gray-400 hover:text-red-600 transition-colors"
//                     >
//                       <LuTrash2 size={16} />
//                     </button>
//                   </div>
//                 </>
//               )}
//             </div>
//           ))
//         ) : (
//           <p className="text-[10px] text-gray-300 text-center mt-4 italic font-bold uppercase">
//             No accounts yet.
//           </p>
//         )}
//       </div>

//       <div className="bg-white flex mt-80 items-center justify-center gap-3 shadow-sm rounded py-2.5 px-7 cursor-pointer hover:bg-gray-50 transition-all">
//         <PiSignInBold className="hidden text-gray-800 md:block" />
//         <Link className="text-xs font-bold text-gray-800 md:text-sm">
//           SIGN IN WITH GOOGLE
//         </Link>
//       </div>
//       <div className="flex mt-8 items-center gap-3 text-gray-800 px-2">
//         <LuBookLock className="text-xs md:text-lg" />
//         <p className="text-xs md:text-lg text-gray-400 font-medium">
//           Personal Ledger
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;
import React, { useState } from "react";
import {
  LuBookLock,
  LuTrash2,
  LuPencilLine,
  LuCheck,
  LuX,
} from "react-icons/lu";
import { PiSignInBold } from "react-icons/pi";
import { Link } from "react-router";
import { useAccounts } from "./AccountContext";

const Sidebar = ({ onPlusClick }) => {
  const { accounts, deleteAccount, updateAccount } = useAccounts();

  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");

  const handleEditClick = (acc) => {
    setEditingId(acc.id);
    setEditValue(acc.userName);
  };

  const handleSave = (acc) => {
    if (editValue.trim() !== "") {
      updateAccount({ ...acc, userName: editValue });
    }
    setEditingId(null);
  };

  return (
    <div className="bg-white py-4 px-4 shadow-sm min-h-screen flex flex-col">
      
      {/* LOGO */}
      <Link
        className="flex items-center justify-center shadow p-2 rounded"
        to="/"
      >
        <img src="/logo.png" alt="logo" className="h-20 w-60 object-cover" />
      </Link>

      <p className="text-center mt-7 text-xs text-gray-400 font-bold mb-8">
        DAILY LEDGER
      </p>

      {/* HEADER */}
      <div className="flex items-center justify-between pt-4 mb-4 border-b border-gray-100 pb-2">
        <p className="text-[14px] text-gray-400 font-bold uppercase">
          Accounts
        </p>

        {/* ✅ FIX: ensure function exists */}
        <button
          onClick={() => onPlusClick && onPlusClick()}
          className="text-xl text-gray-500 font-bold px-2.5 shadow cursor-pointer hover:text-black transition-colors"
        >
          +
        </button>
      </div>

      {/* ACCOUNT LIST */}
      <div className="flex-1 space-y-1 overflow-y-auto">
        {accounts.length > 0 ? (
          accounts.map((acc) => (
            <div
              key={acc.id}
              className="group flex items-center justify-between p-2 rounded hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all"
            >
              {editingId === acc.id ? (
                <div className="flex items-center gap-1 w-full animate-in fade-in duration-200">
                  <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    className="flex-1 text-sm border-b border-black outline-none bg-transparent uppercase font-semibold"
                    autoFocus
                  />
                  <button
                    onClick={() => handleSave(acc)}
                    className="text-green-600"
                  >
                    <LuCheck size={14} />
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="text-red-500"
                  >
                    <LuX size={14} />
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-gray-700 uppercase">
                      {acc.userName}
                    </span>
                    <span className="text-[9px] text-gray-400 font-bold uppercase">
                      {acc.category}
                    </span>
                  </div>

                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleEditClick(acc)}
                      className="text-gray-400 hover:text-blue-600 transition-colors"
                    >
                      <LuPencilLine size={16} />
                    </button>
                    <button
                      onClick={() => deleteAccount(acc.id)}
                      className="text-gray-400 hover:text-red-600 transition-colors"
                    >
                      <LuTrash2 size={16} />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))
        ) : (
          <p className="text-[10px] text-gray-300 text-center mt-4 italic font-bold uppercase">
            No accounts yet.
          </p>
        )}
      </div>

      {/* FOOTER */}
      <div className="mt-auto">
        <div className="bg-white flex items-center justify-center gap-3 shadow-sm rounded py-2.5 px-7 cursor-pointer hover:bg-gray-50 transition-all">
          <PiSignInBold className="hidden text-gray-800 md:block" />
          <span className="text-xs font-bold text-gray-800 md:text-sm">
            SIGN IN WITH GOOGLE
          </span>
        </div>

        <div className="flex mt-6 items-center gap-3 text-gray-800 px-2">
          <LuBookLock className="text-xs md:text-lg" />
          <p className="text-xs md:text-lg text-gray-400 font-medium">
            Personal Ledger
          </p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;