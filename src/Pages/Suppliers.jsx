// import React, { useState } from "react";
// import {
//   ChevronDownIcon,
//   MagnifyingGlassIcon,
//   ArrowUpIcon,
//   ArrowDownIcon,
//   ChevronLeftIcon,
//   ChevronRightIcon,
// } from "@heroicons/react/24/outline";
// import { Link } from "react-router-dom";

//  export const suppliers = [
//     {
//       id: 1,
//       supplierName: "ALLIANCE FOOD COMPANY LLC",
//       supplierLedgerName: "ALLIANCE FOOD COMPANY LLC",
//       totalPayable: "645.75 Rupee",
//       paid: "645.75 Rupee",
//       balance: "---",
//     },
//     {
//       id: 2,
//       supplierName: "Al Diyafa",
//       supplierLedgerName: "Al Diyafa",
//       totalPayable: "641.55 Rupee",
//       paid: "---",
//       balance: "641.55 Rupee Cr",
//     },
//     {
//       id: 3,
//       supplierName: "Bombay Basera",
//       supplierLedgerName: "Bombay Basera",
//       totalPayable: "219.00 Rupee",
//       paid: "219.00 Rupee",
//       balance: "---",
//     },
//     {
//       id: 4,
//       supplierName: "Centurion Consulting LLC",
//       supplierLedgerName: "Centurion Consulting LLC",
//       totalPayable: "1,046.01 Rupee",
//       paid: "246.01 Rupee",
//       balance: "800.00 Rupee Cr",
//     },
//     {
//       id: 5,
//       supplierName: "GALAXY PLAST L.L.C.",
//       supplierLedgerName: "GALAXY PLAST L.L.C.",
//       totalPayable: "427.00 Rupee",
//       paid: "---",
//       balance: "427.00 Rupee Cr",
//     },
//     {
//       id: 6,
//       supplierName: "Golden Dunes General Trading L.L.C",
//       supplierLedgerName: "Golden Dunes General Trading L.L.C.",
//       totalPayable: "177.45 Rupee",
//       paid: "177.45 Rupee",
//       balance: "---",
//     },
//     {
//       id: 7,
//       supplierName: "HAMID & KUMAR ENTERPRISES L.L.C. (Br.)",
//       supplierLedgerName: "HAMID & KUMAR ENTERPRISES L.L.C. (Br.)",
//       totalPayable: "2,485.77 Rupee",
//       paid: "2,501.77 Rupee",
//       balance: "16.00 Rupee Dr",
//     },
//     {
//       id: 8,
//       supplierName: "Other Suppliers",
//       supplierLedgerName: "Other Suppliers",
//       totalPayable: "---",
//       paid: "---",
//       balance: "---",
//     },
//   ];

// const Suppliers = () => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

//   const handleSort = (key) => {
//     let direction = "asc";
//     if (sortConfig.key === key && sortConfig.direction === "asc") {
//       direction = "desc";
//     }
//     setSortConfig({ key, direction });
//   };

//   const getSortIcon = (columnKey) => {
//     if (sortConfig.key === columnKey) {
//       return sortConfig.direction === "asc" ? (
//         <ArrowUpIcon className="w-3 h-3 inline ml-1" />
//       ) : (
//         <ArrowDownIcon className="w-3 h-3 inline ml-1" />
//       );
//     }
//     return null;
//   };

//   return (
//     <div className="bg-white min-h-screen">
//       {/* Header */}
//       <div className="bg-white px-6 py-4">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center space-x-2">
//             <h1 className="text-blue-500 font-medium text-lg">Suppliers</h1>
//           </div>
//           {/* Search and Actions */}
//           <div className="bg-white px-6 py-4">
//             <div className="flex items-center justify-end space-x-2">
//               <div className="relative">
//                 <MagnifyingGlassIcon className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                 <input
//                   type="text"
//                   placeholder="Search"
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="pl-10 pr-4 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
//                 />
//               </div>
//               <button className="bg-blue-500 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-600 transition-colors">
//                 New Supplier
//               </button>
//               <button className="bg-green-500 text-white px-4 py-2 rounded text-sm font-medium hover:bg-green-600 transition-colors">
//                 Export
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Table */}
//       <div className="px-6">
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead>
//               <tr className="border-b bg-gray-50">
//                 <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
//                   Sl.
//                 </th>
//                 <th
//                   className="text-left py-3 px-4 text-sm font-medium text-gray-600 cursor-pointer hover:bg-gray-100"
//                   onClick={() => handleSort("supplierName")}
//                 >
//                   Supplier Name {getSortIcon("supplierName")}
//                 </th>
//                 <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
//                   Supplier Ledger Name
//                 </th>
//                 <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
//                   Total Payable
//                 </th>
//                 <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
//                   Paid
//                 </th>
//                 <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
//                   Balance
//                 </th>
//                 <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
//                   Action
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {suppliers.map((supplier) => (
//                 <tr key={supplier.id} className="border-b hover:bg-gray-50">
//                   <td className="py-3 px-4 text-sm text-gray-600">
//                     {supplier.id}
//                   </td>
//                   <td className="py-3 px-4">
//                     <Link
//                       to={`${supplier.supplierName}`}
//                       className="text-sm text-blue-500 hover:underline cursor-pointer"
//                     >
//                       {supplier.supplierName}
//                     </Link>
//                   </td>
//                   <td className="py-3 px-4 text-sm text-gray-900">
//                     {supplier.supplierLedgerName}
//                   </td>
//                   <td className="py-3 px-4 text-sm text-gray-900 text-right">
//                     {supplier.totalPayable}
//                   </td>
//                   <td className="py-3 px-4 text-sm text-gray-900 text-right">
//                     {supplier.paid}
//                   </td>
//                   <td className="py-3 px-4 text-sm text-gray-900 text-right">
//                     {supplier.balance}
//                   </td>
//                   <td className="py-3 px-4">
//                     <div className="flex items-center space-x-1">
//                       <button className="text-blue-500 hover:underline text-sm">
//                         View Transactions
//                       </button>
//                       <ChevronDownIcon className="w-3 h-3 text-gray-400" />
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Suppliers;

import React, { useState, useMemo } from "react";
import {
  ChevronDownIcon,
  MagnifyingGlassIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { useInvoiceStore } from "../store/slices/invoiceStore"; // Adjust path as needed

const Suppliers = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  // Get suppliers from the invoice store
  const getSuppliers = useInvoiceStore((state) => state.getSuppliers);
  const suppliers = useMemo(() => getSuppliers(), [getSuppliers]);

  // Filter suppliers based on search term
  const filteredSuppliers = useMemo(() => {
    return suppliers.filter(
      (supplier) =>
        supplier.supplierName
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        supplier.gstin?.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [suppliers, searchTerm]);

  // Sort suppliers
  const sortedSuppliers = useMemo(() => {
    if (!sortConfig.key) return filteredSuppliers;

    return [...filteredSuppliers].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (sortConfig.direction === "asc") {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
  }, [filteredSuppliers, sortConfig]);

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (columnKey) => {
    if (sortConfig.key === columnKey) {
      return sortConfig.direction === "asc" ? (
        <ArrowUpIcon className="w-3 h-3 inline ml-1" />
      ) : (
        <ArrowDownIcon className="w-3 h-3 inline ml-1" />
      );
    }
    return null;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-white px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h1 className="text-blue-500 font-medium text-lg">Suppliers</h1>
          </div>
          {/* Search and Actions */}
          <div className="bg-white px-6 py-4">
            <div className="flex items-center justify-end space-x-2">
              <div className="relative">
                <MagnifyingGlassIcon className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search suppliers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                />
              </div>
              <button className="bg-blue-500 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-600 transition-colors">
                New Supplier
              </button>
              <button className="bg-green-500 text-white px-4 py-2 rounded text-sm font-medium hover:bg-green-600 transition-colors">
                Export
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="px-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  Sl.
                </th>
                <th
                  className="text-left py-3 px-4 text-sm font-medium text-gray-600 cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort("supplierName")}
                >
                  Supplier Name {getSortIcon("supplierName")}
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  GSTIN
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  Total Payable
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  Paid
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  Balance
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedSuppliers.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-8 text-center text-gray-500">
                    No suppliers found
                  </td>
                </tr>
              ) : (
                sortedSuppliers.map((supplier, index) => (
                  <tr key={supplier.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {index + 1}
                    </td>
                    <td className="py-3 px-4">
                      <Link
                        to={`${supplier.id}`}
                        className="text-sm text-blue-500 hover:underline cursor-pointer"
                      >
                        {supplier.supplierName}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-900">
                      {supplier.gstin || "---"}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-900 text-right">
                      {formatCurrency(supplier.totalPayable)}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-900 text-right">
                      {supplier.paid > 0
                        ? formatCurrency(supplier.paid)
                        : "---"}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-900 text-right">
                      {supplier.balance > 0
                        ? `${formatCurrency(supplier.balance)} Cr`
                        : supplier.balance < 0
                          ? `${formatCurrency(Math.abs(supplier.balance))} Dr`
                          : "---"}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-1">
                        <button className="text-blue-500 hover:underline text-sm">
                          View Transactions ({supplier.invoices.length})
                        </button>
                        <ChevronDownIcon className="w-3 h-3 text-gray-400" />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Suppliers;
