// import {
//   User,
//   LayoutDashboard,
//   CreditCard,
//   Users,
//   FileText,
//   Building2,
//   FolderOpen,
//   ChevronRight,
//   Menu,
//   X,
//   Banknote,
//   Compass,
//   DoorOpen,
//   LogOut,
// } from "lucide-react";
// import React, { useState } from "react";
// import { NavLink } from "react-router-dom";

// export default function Sidebar() {
//   const [activeItem, setActiveItem] = useState("Client Dashboard");
//   const [isCollapsed, setIsCollapsed] = useState(false);

//   const menuItems = [
//     {
//       icon: LayoutDashboard,
//       to: `.`,
//       label: "Client Dashboard",
//       color: "from-blue-500 to-blue-600",
//       description: "Overview and analytics",
//     },
//     {
//       icon: CreditCard,
//       to: "transactions",
//       label: "Transactions",
//       color: "from-emerald-500 to-emerald-600",
//       description: "Payment management",
//     },
//     {
//       icon: Users,
//       label: "Customers",
//       to: "customers",
//       color: "from-purple-500 to-purple-600",
//       description: "Client directory",
//     },
//     {
//       icon: Banknote,
//       to: "suppliers",
//       label: "Suppliers",
//       color: "from-purple-500 to-purple-600",
//       description: "Financial records",
//     },
//     {
//       icon: FileText,
//       to: "statements",
//       label: "Bank Statements",
//       color: "from-orange-500 to-orange-600",
//       description: "Financial records",
//     },
//     {
//       icon: Building2,
//       to: "company",
//       label: "Company Details",
//       color: "from-teal-500 to-teal-600",
//       description: "Business information",
//     },
//     {
//       icon: FolderOpen,
//       to: "documents",
//       label: "Documents",
//       color: "from-pink-500 to-pink-600",
//       description: "File management",
//     },
//   ];

//   const handleItemClick = (item) => {
//     setActiveItem(item.label);
//     // Add your navigation logic here
//     console.log(`Navigating to ${item.label}`);
//   };

//   return (
//     <div
//       className={`
//       ${isCollapsed ? "w-20" : "w-72"}
//       bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900
//       shadow-2xl transition-all duration-300 ease-in-out
//       border-r border-slate-700/50 backdrop-blur-sm h-full
//     `}
//     >
//       {/* Header Section */}
//       <div className="relative h-20 bg-slate-700/ flex items-center justify-between px-4 border-b border-slate-700/50">
//         {!isCollapsed && (
//           <div className="flex items-center space-x-3">
//             <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm">
//               <div className="flex items-center justify-center rounded-lg">
//                 <Compass size={25} className="text-white" />
//               </div>
//             </div>
//             <div>
//               <h1 className="text-white font-bold text-lg tracking-wider">
//                 Finance Manager
//               </h1>
//             </div>
//           </div>
//         )}

//         <button
//           onClick={() => setIsCollapsed(!isCollapsed)}
//           className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-200 text-white hover:scale-110"
//         >
//           {isCollapsed ? <Menu size={18} /> : <X size={18} />}
//         </button>
//       </div>

//       {/* Navigation Menu */}
//       <div className="flex flex-col mt-8 px-3 space-y-2">
//         {menuItems.map((item, index) => {
//           const IconComponent = item.icon;
//           const isActive = activeItem === item.label;

//           return (
//             <NavLink
//               to={`${item.to}`}
//               key={index}
//               onClick={() => handleItemClick(item)}
//               className={`
//                 relative flex items-center justify-between rounded-xl cursor-pointer
//                 transition-all duration-300 ease-in-out group overflow-hidden
//                 ${isCollapsed ? "px-3 py-4" : "px-4 py-4"}
//                 ${
//                   isActive
//                     ? `bg-gradient-to-r ${item.color} text-white shadow-lg shadow-black/20 transform scale-[1.02]`
//                     : "text-slate-300 hover:text-white hover:bg-slate-700/30 hover:shadow-lg hover:shadow-black/10"
//                 }
//               `}
//             >
//               {/* Active indicator */}
//               {isActive && (
//                 <div className="absolute left-0 top-0 w-1 h-full rounded-r-full"></div>
//               )}

//               <div className="flex items-center space-x-4 min-w-0 flex-1">
//                 <div
//                   className={`
//                   p-2 rounded-lg transition-all duration-200
//                   ${
//                     isActive
//                       ? "bg-white/20 shadow-lg"
//                       : "bg-slate-700/50 group-hover:bg-slate-600/50 group-hover:scale-110"
//                   }
//                 `}
//                 >
//                   <IconComponent
//                     size={20}
//                     className={`
//                       transition-all duration-200
//                       ${
//                         isActive
//                           ? "text-white"
//                           : "text-slate-400 group-hover:text-white"
//                       }
//                     `}
//                   />
//                 </div>

//                 {!isCollapsed && (
//                   <div className="flex-1 min-w-0">
//                     <div className="font-semibold text-sm tracking-wide truncate">
//                       {item.label}
//                     </div>
//                     <div
//                       className={`
//                       text-xs mt-1 transition-all duration-200
//                       ${
//                         isActive
//                           ? "text-white/70"
//                           : "text-slate-500 group-hover:text-slate-300"
//                       }
//                     `}
//                     >
//                       {item.description}
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {!isCollapsed && (
//                 <ChevronRight
//                   size={16}
//                   className={`
//                     transition-all duration-300 flex-shrink-0
//                     ${
//                       isActive
//                         ? "text-white transform rotate-90 scale-110"
//                         : "text-slate-500 opacity-0 group-hover:opacity-100 group-hover:text-white group-hover:translate-x-1"
//                     }
//                   `}
//                 />
//               )}
//             </NavLink>
//           );
//         })}
//       </div>

//       {/* Bottom Section - User Profile */}
//       {!isCollapsed ? (
//         <div className="absolute bottom-6 left-3 right-3">
//           <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50 backdrop-blur-sm">
//             <div className="flex items-center justify-center">
//               <div className=" rounded-full gap-2 cursor-pointer hover:scale-110 ease-linear duration-100 flex items-center justify-between">
//                 <LogOut size={20} className="hover:scale-105 text-white" />
//                 <h2 className="text-red-500 text-lg font-semibold place-items-start p-0 pb-0.5">
//                   Logout
//                 </h2>
//               </div>
//             </div>
//           </div>
//         </div>
//       ) : (
//         <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
//           <div className="relative">
//             <div className="w-10 h-10 rounded-full flex items-center justify-center">
//               <LogOut
//                 size={24}
//                 className="hover:scale-110 duration-300 ease-in-out text-red-500"
//               />
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import {
  User,
  LayoutDashboard,
  CreditCard,
  Users,
  FileText,
  Building2,
  FolderOpen,
  ChevronRight,
  Menu,
  X,
  Banknote,
  Compass,
  LogOut,
  StepBack,
} from "lucide-react";
import React, { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const [activeItem, setActiveItem] = useState("Client Dashboard");
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    {
      icon: LayoutDashboard,
      to: ".",
      label: "Dashboard",
    },
    {
      icon: CreditCard,
      to: "transactions",
      label: "Transactions",
    },
    {
      icon: Users,
      label: "Customers",
      to: "customers",
    },
    {
      icon: Banknote,
      to: "suppliers",
      label: "Suppliers",
    },
    {
      icon: FileText,
      to: "statements",
      label: "Bank Statements",
    },
    {
      icon: Building2,
      to: "company",
      label: "Company Details",
    },
    {
      icon: FolderOpen,
      to: "documents",
      label: "Documents",
    },
  ];

  const handleItemClick = (item) => {
    setActiveItem(item.label);
  };

  return (
    <div
      className={`
        ${isCollapsed ? "w-16" : "w-64"}
        bg-white border-r border-gray-200
        transition-all duration-300 h-full flex flex-col
      `}
    >
      {/* Header */}
      <div
        className={`h-[61px] flex items-center justify-between px-4 ${isCollapsed && "border-b"} border-black`}
      >
        {!isCollapsed && (
          <div className="flex items-center space-x-3">
            <h1 className="text-gray-900 pl-4 font-semibold text-2xl">
              Artha Setu
            </h1>
          </div>
        )}

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded-lg hover:bg-blue-200 transition-colors text-gray-600"
        >
          {isCollapsed ? <Menu size={18} /> : <StepBack size={18} />}
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 py-4 px-2 space-y-1">
        {menuItems.map((item, index) => {
          const IconComponent = item.icon;
          const isActive = activeItem === item.label;

          return (
            <NavLink
              to={item.to}
              key={index}
              onClick={() => handleItemClick(item)}
              title={isCollapsed ? item.label : ""}
              className={`
    flex items-center rounded-lg cursor-pointer
    transition-all
    ${isCollapsed ? "px-3 py-3 justify-center" : "px-3 py-3"}
    ${
      isActive
        ? "bg-blue-50 text-blue-600"
        : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
    }
  `}
            >
              <IconComponent
                size={20}
                className={`
                  ${isActive ? "text-blue-600" : "text-gray-500"}
                  ${!isCollapsed && "mr-3"}
                `}
              />

              {!isCollapsed && (
                <span className="font-medium text-sm truncate">
                  {item.label}
                </span>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Logout */}
      <div className="p-2 border-t border-gray-200">
        <NavLink
          to="/"
          className={`
            w-full flex items-center justify-center rounded-lg cursor-pointer
            transition-all duration-200 text-red-600 hover:bg-red-50
            ${isCollapsed ? "px-3 py-3 justify-center" : "px-3 py-3"}
          `}
        >
          <LogOut size={20} className={!isCollapsed ? "mr-3" : ""} />
          {!isCollapsed && <span className="font-medium text-lg">Logout</span>}
        </NavLink>
      </div>
    </div>
  );
}
