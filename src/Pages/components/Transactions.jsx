import React, { useState } from "react";
import {
  ChevronDownIcon,
  MagnifyingGlassIcon,
  EyeIcon,
  DocumentIcon,
  XMarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";

const Transactions = () => {
  const [activeTab, setActiveTab] = useState("Sales");
  const [filterStatus, setFilterStatus] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const transactions = [
    {
      id: 1,
      date: "07/01/2023",
      docNo: "227...",
      type: "Sales - Local W",
      customer: "Mandoby 3...",
      invoiceDate: "07/01/2023",
      invoiceNo: "CCLLC/2023/1",
      totalAmount: "1,675.00 AED",
      paidAmount: "0.00 AED",
      balance: "1,675.00 AED",
      status: "Unpaid",
    },
    {
      id: 2,
      date: "03/01/2023",
      docNo: "236...",
      type: "Sales - Local",
      customer: "ANWAR I L",
      invoiceDate: "03/01/2023",
      invoiceNo: "AF#-229700",
      totalAmount: "148.71 AED",
      paidAmount: "100.00 AED",
      balance: "48.71 AED",
      status: "Partially Paid",
    },
    {
      id: 3,
      date: "01/01/2023",
      docNo: "237...",
      type: "Sales - Consult",
      customer: "Mandoby 3...",
      invoiceDate: "01/01/2023",
      invoiceNo: "CCLLC/2023/1",
      totalAmount: "1,675.00 AED",
      paidAmount: "600.00 AED",
      balance: "975.00 AED",
      status: "Partially Paid",
    },
  ];

  const tabs = [
    { name: "Sales", count: 3, active: true },
    { name: "Purchase", count: 6 },
    { name: "Expenses", count: 2 },
    { name: "Payments", count: 11 },
    { name: "Other Entries", count: 6 },
    { name: "Ledger Enquiry" },
  ];

  const statusFilters = [
    "All",
    "Unpaid",
    "Partially paid",
    "Paid",
    "Cancelled",
  ];

  const getStatusBadge = (status) => {
    const baseClasses = "px-2 py-1 rounded text-xs font-medium";
    switch (status) {
      case "Unpaid":
        return `${baseClasses} bg-red-100 text-red-600`;
      case "Partially Paid":
        return `${baseClasses} bg-orange-100 text-orange-600`;
      case "Paid":
        return `${baseClasses} bg-green-100 text-green-600`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-600`;
    }
  };

  return (
    <div className=" ">
      {/* Header */}
      <div className="bg-white px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h1 className="text-blue-500 font-medium text-lg">Transactions</h1>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white px-6">
        <div className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`pb-3 pt-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.name
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.name} {tab.count && `(${tab.count})`}
            </button>
          ))}
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {statusFilters.map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1 text-sm rounded transition-colors ${
                  filterStatus === status
                    ? "bg-blue-100 text-blue-600"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <MagnifyingGlassIcon className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button className="bg-green-500 text-white px-4 py-2 rounded text-sm font-medium hover:bg-green-600 transition-colors">
              Export
            </button>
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
                  #
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  Date <ChevronDownIcon className="w-3 h-3 inline ml-1" />
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  Doc
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  Type
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  Customer
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  Invoice Da...
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  Invoice Nu...
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  Total Amo...
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  Paid Amt
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  Balance
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                      <span className="text-xs">{transaction.id}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {transaction.date}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {transaction.docNo}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {transaction.type}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {transaction.customer}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {transaction.invoiceDate}
                  </td>
                  <td className="py-3 px-4 text-sm text-blue-500">
                    {transaction.invoiceNo}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {transaction.totalAmount}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {transaction.paidAmount}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {transaction.balance}
                  </td>
                  <td className="py-3 px-4">
                    <span className={getStatusBadge(transaction.status)}>
                      {transaction.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <button className="p-1 hover:bg-gray-200 rounded">
                        <EyeIcon className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-1 hover:bg-gray-200 rounded">
                        <DocumentIcon className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-1 hover:bg-gray-200 rounded">
                        <XMarkIcon className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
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

export default Transactions;
