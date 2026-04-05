import React, { useState } from "react";
import {
  ChevronDownIcon,
  MagnifyingGlassIcon,
  ChevronUpIcon,
  ArrowUpIcon,
  ArrowDownIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";

export const customers = [
  {
    id: 1,
    customerName: "ANWAR FLOUR MILL TR",
    customerLedgerName: "ANWAR FLOUR MILL TR",
    totalReceivable: "148.71 Rupee",
    receipts: "100.00 Rupee",
    balance: "48.71 Rupee",
  },
  {
    id: 2,
    customerName: "Fatayer Inc",
    customerLedgerName: "Fatayer Inc",
    totalReceivable: "---",
    receipts: "---",
    balance: "---",
  },
  {
    id: 3,
    customerName: "Mandoby 360",
    customerLedgerName: "Mandoby 360",
    totalReceivable: "3,150.00 Rupee",
    receipts: "600.00 Rupee",
    balance: "2,550.00 Rupee",
  },
  {
    id: 4,
    customerName: "Proton LLC",
    customerLedgerName: "Proton LLC",
    totalReceivable: "---",
    receipts: "---",
    balance: "---",
  },
  {
    id: 5,
    customerName: "Walk-in Customer",
    customerLedgerName: "Walk-in Customer",
    totalReceivable: "---",
    receipts: "---",
    balance: "---",
  },
];

const Customers = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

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
    return <ChevronUpIcon className="w-3 h-3 inline ml-1 text-gray-400" />;
  };

  return (
    <div className="">
      {/* Header */}
      <div className="bg-white px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h1 className="text-blue-500 font-medium text-lg">Customers</h1>
          </div>
          <div className="bg-white px-6 py-4">
            <div className="flex items-center justify-end space-x-2">
              <div className="relative">
                <MagnifyingGlassIcon className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                />
              </div>
              <button className="bg-blue-500 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-600 transition-colors">
                New Customer
              </button>
              <button className="bg-green-500 text-white px-4 py-2 rounded text-sm font-medium hover:bg-green-600 transition-colors">
                Export
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Actions */}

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
                  onClick={() => handleSort("customerName")}
                >
                  Customer Name {getSortIcon("customerName")}
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  Customer Ledger Name
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  Total Receivable
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  Receipts
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  Balance
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  Action
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 w-8"></th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {customer.id}
                  </td>
                  <td className="py-3 px-4">
                    <Link
                      to={`${customer.customerName}`}
                      className="text-sm text-blue-500 hover:underline cursor-pointer"
                    >
                      {customer.customerName}
                    </Link>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {customer.customerLedgerName}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900 text-right">
                    {customer.totalReceivable}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900 text-right">
                    {customer.receipts}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900 text-right">
                    {customer.balance}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-1">
                      <button className="text-blue-500 hover:underline text-sm">
                        View Transactions
                      </button>
                      <ChevronDownIcon className="w-3 h-3 text-gray-400" />
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <button className="text-gray-400 hover:text-gray-600">
                      <span className="text-lg">⋮</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Customers;
