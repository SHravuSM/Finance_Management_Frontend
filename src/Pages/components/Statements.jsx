import React, { useState } from "react";
import {
  ChevronDownIcon,
  MagnifyingGlassIcon,
  ChevronLeftIcon,
  EyeIcon,
  ArrowPathIcon,
  PlusIcon,
  Bars3Icon,
  DocumentIcon,
  UserGroupIcon,
  CreditCardIcon,
  BuildingLibraryIcon,
  BuildingOffice2Icon,
  DocumentTextIcon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/outline";

const Statements = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("Bank Accounts");

  const bankAccounts = [
    {
      id: 1,
      name: "Add Bank Account",
      isAddButton: true,
    },
  ];

  const emiratesAccount = {
    name: "Emirates NBD - AED",
    iban: "IBAN277821222",
    type: "Saving",
  };

  const statements = [
    {
      id: 1,
      name: "Bank Statement - AED - Jan 2023 040808781.pdf",
      status: "Posting in Progress",
      statusColor: "bg-yellow-100 text-yellow-700",
    },
    {
      id: 2,
      name: "8002 - Bank Statement - Nov 2021 021125836.pdf",
      status: "Reviewed",
      statusColor: "bg-blue-100 text-blue-700",
    },
    {
      id: 3,
      name: "Bank Statement - AED - Jan 2021 014129171.pdf",
      status: "Under Process",
      statusColor: "bg-yellow-100 text-yellow-700",
    },
  ];

  const sidebarItems = [
    { icon: Bars3Icon, label: "Client Dashboard", active: false },
    { icon: CreditCardIcon, label: "Transactions", active: false },
    { icon: UserGroupIcon, label: "Customers", active: false },
    { icon: BuildingOffice2Icon, label: "Suppliers", active: false },
    { icon: BuildingLibraryIcon, label: "Bank Statements", active: true },
    { icon: BuildingOffice2Icon, label: "Company Details", active: false },
    { icon: DocumentTextIcon, label: "Documents", active: false },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ChevronLeftIcon className="w-5 h-5 text-gray-600" />
              <h1 className="text-blue-500 font-medium text-lg">
                Bank Statements
              </h1>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6">
          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* Add Bank Account Card */}
            <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-8 flex flex-col items-center justify-center hover:border-blue-400 cursor-pointer">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <PlusIcon className="w-6 h-6 text-blue-500" />
              </div>
              <span className="text-gray-600 text-sm">Add Bank Account</span>
            </div>

            {/* Emirates NBD Account Card */}
            <div className="bg-white rounded-lg border p-6">
              <div className="mb-4">
                <h3 className="font-medium text-gray-900 mb-1">
                  Emirates NBD - AED
                </h3>
                <div className="text-sm text-gray-600">
                  <div>IBAN</div>
                  <div className="font-mono">{emiratesAccount.iban}</div>
                  <div className="mt-2">
                    <span className="text-gray-500">Type</span>
                    <span className="ml-2">{emiratesAccount.type}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-lg">
            <div className="flex border-b">
              <button
                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === "Bank Accounts"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
                onClick={() => setActiveTab("Bank Accounts")}
              >
                Bank Accounts
              </button>
              <button
                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === "Ready For Posting"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
                onClick={() => setActiveTab("Ready For Posting")}
              >
                Ready For Posting
              </button>
              <button
                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === "Not Ready For Posting"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
                onClick={() => setActiveTab("Not Ready For Posting")}
              >
                Not Ready For Posting
              </button>

              {/* Right side actions */}
              <div className="ml-auto flex items-center space-x-2 px-4">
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
                <button className="bg-blue-500 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-600 transition-colors">
                  Upload File
                </button>
                <button className="bg-blue-500 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-600 transition-colors">
                  Add Account
                </button>
                <button className="bg-green-500 text-white px-4 py-2 rounded text-sm font-medium hover:bg-green-600 transition-colors">
                  Export
                </button>
              </div>
            </div>

            {/* Emirates NBD Account Header */}
            <div className="bg-blue-500 text-white p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <span className="font-medium">Emirates NBD - AED</span>
                  <span>Account No.: IBAN277821222</span>
                  <span>Type: Saving</span>
                  <span>Currency: AED</span>
                </div>
              </div>
            </div>

            {/* Statements List */}
            <div className="p-4">
              <div className="space-y-3">
                {statements.map((statement) => (
                  <div
                    key={statement.id}
                    className="flex items-center justify-between p-3 hover:bg-gray-50 rounded"
                  >
                    <div className="flex items-center space-x-3">
                      <DocumentIcon className="w-5 h-5 text-gray-400" />
                      <span className="text-sm text-gray-900">
                        {statement.name}
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${statement.statusColor}`}
                      >
                        {statement.status}
                      </span>
                      <div className="flex items-center space-x-1">
                        <button className="p-1 hover:bg-gray-200 rounded">
                          <EyeIcon className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-1 hover:bg-gray-200 rounded">
                          <ArrowPathIcon className="w-4 h-4 text-gray-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statements;
