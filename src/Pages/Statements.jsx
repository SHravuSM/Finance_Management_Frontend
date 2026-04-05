// import React, { useState } from "react";
// import {
//   ChevronDownIcon,
//   MagnifyingGlassIcon,
//   ChevronLeftIcon,
//   EyeIcon,
//   ArrowPathIcon,
//   PlusIcon,
//   Bars3Icon,
//   DocumentIcon,
//   UserGroupIcon,
//   CreditCardIcon,
//   BuildingLibraryIcon,
//   BuildingOffice2Icon,
//   DocumentTextIcon,
//   ArrowRightOnRectangleIcon,
// } from "@heroicons/react/24/outline";

// const Statements = () => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [activeTab, setActiveTab] = useState("Bank Accounts");

//   const bankAccounts = [
//     {
//       id: 1,
//       name: "Add Bank Account",
//       isAddButton: true,
//     },
//   ];

//   const emiratesAccount = {
//     name: "Emirates NBD - AED",
//     iban: "IBAN277821222",
//     type: "Saving",
//   };

//   const statements = [
//     {
//       id: 1,
//       name: "Bank Statement - AED - Jan 2023 040808781.pdf",
//       status: "Posting in Progress",
//       statusColor: "bg-yellow-100 text-yellow-700",
//     },
//     {
//       id: 2,
//       name: "8002 - Bank Statement - Nov 2021 021125836.pdf",
//       status: "Reviewed",
//       statusColor: "bg-blue-100 text-blue-700",
//     },
//     {
//       id: 3,
//       name: "Bank Statement - AED - Jan 2021 014129171.pdf",
//       status: "Under Process",
//       statusColor: "bg-yellow-100 text-yellow-700",
//     },
//   ];

//   const sidebarItems = [
//     { icon: Bars3Icon, label: "Client Dashboard", active: false },
//     { icon: CreditCardIcon, label: "Transactions", active: false },
//     { icon: UserGroupIcon, label: "Customers", active: false },
//     { icon: BuildingOffice2Icon, label: "Suppliers", active: false },
//     { icon: BuildingLibraryIcon, label: "Bank Statements", active: true },
//     { icon: BuildingOffice2Icon, label: "Company Details", active: false },
//     { icon: DocumentTextIcon, label: "Documents", active: false },
//   ];

//   return (
//     <div className="flex h-screen bg-gray-50">
//       {/* Main Content */}
//       <div className="flex-1 flex flex-col">
//         {/* Header */}
//         <div className="bg-white border-b px-6 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center space-x-2">
//               <ChevronLeftIcon className="w-5 h-5 text-gray-600" />
//               <h1 className="text-blue-500 font-medium text-lg">
//                 Bank Statements
//               </h1>
//             </div>
//           </div>
//         </div>

//         {/* Content Area */}
//         <div className="flex-1 p-6">
//           <div className="grid grid-cols-2 gap-6 mb-6">
//             {/* Add Bank Account Card */}
//             <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-8 flex flex-col items-center justify-center hover:border-blue-400 cursor-pointer">
//               <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
//                 <PlusIcon className="w-6 h-6 text-blue-500" />
//               </div>
//               <span className="text-gray-600 text-sm">Add Bank Account</span>
//             </div>

//             {/* Emirates NBD Account Card */}
//             <div className="bg-white rounded-lg border p-6">
//               <div className="mb-4">
//                 <h3 className="font-medium text-gray-900 mb-1">
//                   Emirates NBD - AED
//                 </h3>
//                 <div className="text-sm text-gray-600">
//                   <div>IBAN</div>
//                   <div className="font-mono">{emiratesAccount.iban}</div>
//                   <div className="mt-2">
//                     <span className="text-gray-500">Type</span>
//                     <span className="ml-2">{emiratesAccount.type}</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Tabs */}
//           <div className="bg-white rounded-lg">
//             <div className="flex border-b">
//               <button
//                 className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
//                   activeTab === "Bank Accounts"
//                     ? "border-blue-500 text-blue-600"
//                     : "border-transparent text-gray-500 hover:text-gray-700"
//                 }`}
//                 onClick={() => setActiveTab("Bank Accounts")}
//               >
//                 Bank Accounts
//               </button>
//               <button
//                 className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
//                   activeTab === "Ready For Posting"
//                     ? "border-blue-500 text-blue-600"
//                     : "border-transparent text-gray-500 hover:text-gray-700"
//                 }`}
//                 onClick={() => setActiveTab("Ready For Posting")}
//               >
//                 Ready For Posting
//               </button>
//               <button
//                 className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
//                   activeTab === "Not Ready For Posting"
//                     ? "border-blue-500 text-blue-600"
//                     : "border-transparent text-gray-500 hover:text-gray-700"
//                 }`}
//                 onClick={() => setActiveTab("Not Ready For Posting")}
//               >
//                 Not Ready For Posting
//               </button>

//               {/* Right side actions */}
//               <div className="ml-auto flex items-center space-x-2 px-4">
//                 <div className="relative">
//                   <MagnifyingGlassIcon className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                   <input
//                     type="text"
//                     placeholder="Search"
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     className="pl-10 pr-4 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   />
//                 </div>
//                 <button className="bg-blue-500 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-600 transition-colors">
//                   Upload File
//                 </button>
//                 <button className="bg-blue-500 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-600 transition-colors">
//                   Add Account
//                 </button>
//                 <button className="bg-green-500 text-white px-4 py-2 rounded text-sm font-medium hover:bg-green-600 transition-colors">
//                   Export
//                 </button>
//               </div>
//             </div>

//             {/* Emirates NBD Account Header */}
//             <div className="bg-blue-500 text-white p-4">
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center space-x-4">
//                   <span className="font-medium">Emirates NBD - AED</span>
//                   <span>Account No.: IBAN277821222</span>
//                   <span>Type: Saving</span>
//                   <span>Currency: AED</span>
//                 </div>
//               </div>
//             </div>

//             {/* Statements List */}
//             <div className="p-4">
//               <div className="space-y-3">
//                 {statements.map((statement) => (
//                   <div
//                     key={statement.id}
//                     className="flex items-center justify-between p-3 hover:bg-gray-50 rounded"
//                   >
//                     <div className="flex items-center space-x-3">
//                       <DocumentIcon className="w-5 h-5 text-gray-400" />
//                       <span className="text-sm text-gray-900">
//                         {statement.name}
//                       </span>
//                     </div>
//                     <div className="flex items-center space-x-3">
//                       <span
//                         className={`px-2 py-1 rounded text-xs font-medium ${statement.statusColor}`}
//                       >
//                         {statement.status}
//                       </span>
//                       <div className="flex items-center space-x-1">
//                         <button className="p-1 hover:bg-gray-200 rounded">
//                           <EyeIcon className="w-4 h-4 text-gray-600" />
//                         </button>
//                         <button className="p-1 hover:bg-gray-200 rounded">
//                           <ArrowPathIcon className="w-4 h-4 text-gray-600" />
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Statements;

// import React, { useState, useMemo } from "react";
// import { useInvoiceStore } from "../../store/invoiceStore"; // Adjust path as needed
// import {
//   ChevronDownIcon,
//   MagnifyingGlassIcon,
//   ChevronLeftIcon,
//   EyeIcon,
//   ArrowPathIcon,
//   PlusIcon,
//   Bars3Icon,
//   DocumentIcon,
//   UserGroupIcon,
//   CreditCardIcon,
//   BuildingLibraryIcon,
//   BuildingOffice2Icon,
//   DocumentTextIcon,
//   ArrowRightOnRectangleIcon,
// } from "@heroicons/react/24/outline";

// const Statements = () => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [activeTab, setActiveTab] = useState("Bank Accounts");
//   const [selectedAccount, setSelectedAccount] = useState(null);

//   const { getBankAccounts, getStatementsByAccount, getBankStatements } =
//     useInvoiceStore();

//   const bankAccounts = useMemo(() => getBankAccounts(), [getBankAccounts]);
//   const allStatements = useMemo(() => getBankStatements(), [getBankStatements]);

//   const filteredStatements = useMemo(() => {
//     let statements = selectedAccount
//       ? getStatementsByAccount(selectedAccount.id)
//       : allStatements;

//     if (activeTab === "Ready For Posting") {
//       statements = statements.filter((s) => s.status === "Ready for Posting");
//     } else if (activeTab === "Not Ready For Posting") {
//       statements = statements.filter((s) => s.status === "Processing Failed");
//     }

//     if (searchTerm) {
//       statements = statements.filter(
//         (s) =>
//           s.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           s.bankName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           s.accountHolder.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }

//     return statements;
//   }, [
//     selectedAccount,
//     allStatements,
//     activeTab,
//     searchTerm,
//     getStatementsByAccount,
//   ]);

//   const getStatusColor = (status) => {
//     switch (status) {
//       case "Ready for Posting":
//         return "bg-green-100 text-green-700";
//       case "Processing Failed":
//         return "bg-red-100 text-red-700";
//       case "Under Process":
//         return "bg-yellow-100 text-yellow-700";
//       default:
//         return "bg-gray-100 text-gray-700";
//     }
//   };

//   const formatDate = (dateString) => {
//     if (!dateString) return "N/A";
//     try {
//       return new Date(dateString).toLocaleDateString();
//     } catch {
//       return dateString;
//     }
//   };

//   const formatAmount = (amount, currency = "INR") => {
//     if (amount === null || amount === undefined) return "N/A";
//     return new Intl.NumberFormat("en-IN", {
//       style: "currency",
//       currency: currency,
//     }).format(amount);
//   };

//   return (
//     <div className="flex h-screen bg-gray-50">
//       {/* Main Content */}
//       <div className="flex-1 flex flex-col">
//         {/* Header */}
//         <div className="bg-white border-b px-6 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center space-x-2">
//               <ChevronLeftIcon className="w-5 h-5 text-gray-600" />
//               <h1 className="text-blue-500 font-medium text-lg">
//                 Bank Statements
//               </h1>
//             </div>
//           </div>
//         </div>

//         {/* Content Area */}
//         <div className="flex-1 p-6">
//           {/* Bank Accounts Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
//             {/* Add Bank Account Card */}
//             <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-8 flex flex-col items-center justify-center hover:border-blue-400 cursor-pointer">
//               <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
//                 <PlusIcon className="w-6 h-6 text-blue-500" />
//               </div>
//               <span className="text-gray-600 text-sm">Add Bank Account</span>
//             </div>

//             {/* Bank Account Cards */}
//             {bankAccounts.map((account) => (
//               <div
//                 key={account.id}
//                 className={`bg-white rounded-lg border p-6 cursor-pointer transition-all hover:shadow-md ${
//                   selectedAccount?.id === account.id
//                     ? "border-blue-500 ring-2 ring-blue-200"
//                     : ""
//                 }`}
//                 onClick={() =>
//                   setSelectedAccount(
//                     selectedAccount?.id === account.id ? null : account
//                   )
//                 }
//               >
//                 <div className="mb-4">
//                   <h3 className="font-medium text-gray-900 mb-1">
//                     {account.name}
//                   </h3>
//                   <div className="text-sm text-gray-600">
//                     <div className="mb-2">
//                       <span className="font-mono text-xs">
//                         {account.accountId}
//                       </span>
//                     </div>
//                     <div className="flex justify-between items-center">
//                       <span className="text-gray-500">
//                         Type: {account.type}
//                       </span>
//                       <span className="text-blue-600 font-medium">
//                         {account.statements.length} statements
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Tabs and Statements List */}
//           <div className="bg-white rounded-lg">
//             <div className="flex border-b">
//               <button
//                 className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
//                   activeTab === "Bank Accounts"
//                     ? "border-blue-500 text-blue-600"
//                     : "border-transparent text-gray-500 hover:text-gray-700"
//                 }`}
//                 onClick={() => setActiveTab("Bank Accounts")}
//               >
//                 All Statements ({allStatements.length})
//               </button>
//               <button
//                 className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
//                   activeTab === "Ready For Posting"
//                     ? "border-blue-500 text-blue-600"
//                     : "border-transparent text-gray-500 hover:text-gray-700"
//                 }`}
//                 onClick={() => setActiveTab("Ready For Posting")}
//               >
//                 Ready For Posting (
//                 {
//                   allStatements.filter((s) => s.status === "Ready for Posting")
//                     .length
//                 }
//                 )
//               </button>
//               <button
//                 className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
//                   activeTab === "Not Ready For Posting"
//                     ? "border-blue-500 text-blue-600"
//                     : "border-transparent text-gray-500 hover:text-gray-700"
//                 }`}
//                 onClick={() => setActiveTab("Not Ready For Posting")}
//               >
//                 Not Ready For Posting (
//                 {
//                   allStatements.filter((s) => s.status === "Processing Failed")
//                     .length
//                 }
//                 )
//               </button>

//               {/* Right side actions */}
//               <div className="ml-auto flex items-center space-x-2 px-4">
//                 <div className="relative">
//                   <MagnifyingGlassIcon className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                   <input
//                     type="text"
//                     placeholder="Search statements..."
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     className="pl-10 pr-4 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   />
//                 </div>
//                 <button className="bg-blue-500 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-600 transition-colors">
//                   Upload File
//                 </button>
//                 <button className="bg-blue-500 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-600 transition-colors">
//                   Add Account
//                 </button>
//                 <button className="bg-green-500 text-white px-4 py-2 rounded text-sm font-medium hover:bg-green-600 transition-colors">
//                   Export
//                 </button>
//               </div>
//             </div>

//             {/* Selected Account Header */}
//             {selectedAccount && (
//               <div className="bg-blue-500 text-white p-4">
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center space-x-4">
//                     <span className="font-medium">{selectedAccount.name}</span>
//                     <span>Account No.: {selectedAccount.accountId}</span>
//                     <span>Type: {selectedAccount.type}</span>
//                     <span>Currency: {selectedAccount.currency}</span>
//                   </div>
//                   <button
//                     onClick={() => setSelectedAccount(null)}
//                     className="text-white hover:text-blue-200"
//                   >
//                     Show All Accounts
//                   </button>
//                 </div>
//               </div>
//             )}

//             {/* Statements List */}
//             <div className="p-4">
//               {filteredStatements.length > 0 ? (
//                 <div className="space-y-3">
//                   {filteredStatements.map((statement) => (
//                     <div
//                       key={statement.id}
//                       className="flex items-center justify-between p-4 hover:bg-gray-50 rounded border"
//                     >
//                       <div className="flex items-center space-x-4 flex-1">
//                         <DocumentIcon className="w-6 h-6 text-gray-400 flex-shrink-0" />
//                         <div className="flex-1 min-w-0">
//                           <div className="text-sm font-medium text-gray-900 truncate">
//                             {statement.fileName}
//                           </div>
//                           <div className="text-xs text-gray-500 mt-1">
//                             <span className="mr-4">{statement.bankName}</span>
//                             <span className="mr-4">
//                               Account: {statement.accountId}
//                             </span>
//                             <span className="mr-4">
//                               Period:{" "}
//                               {formatDate(statement.statementPeriod?.start)} -{" "}
//                               {formatDate(statement.statementPeriod?.end)}
//                             </span>
//                             <span className="mr-4">
//                               Transactions: {statement.totalTransactions}
//                             </span>
//                             <span>
//                               Balance:{" "}
//                               {formatAmount(
//                                 statement.closingBalance,
//                                 statement.currency
//                               )}
//                             </span>
//                           </div>
//                         </div>
//                       </div>
//                       <div className="flex items-center space-x-3">
//                         <span
//                           className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
//                             statement.status
//                           )}`}
//                         >
//                           {statement.status}
//                         </span>
//                         <div className="flex items-center space-x-1">
//                           <button className="p-2 hover:bg-gray-200 rounded-full">
//                             <EyeIcon className="w-4 h-4 text-gray-600" />
//                           </button>
//                           <button className="p-2 hover:bg-gray-200 rounded-full">
//                             <ArrowPathIcon className="w-4 h-4 text-gray-600" />
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               ) : (
//                 <div className="text-center py-8 text-gray-500">
//                   <DocumentIcon className="w-12 h-12 mx-auto mb-4 text-gray-300" />
//                   <p>No bank statements found</p>
//                   {searchTerm && (
//                     <p className="text-sm mt-2">
//                       Try adjusting your search terms
//                     </p>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Statements;

import React, { useState, useMemo } from "react";
import { useInvoiceStore } from "../store/slices/invoiceStore";
import {
  ChevronDownIcon,
  MagnifyingGlassIcon,
  ChevronLeftIcon,
  EyeIcon,
  ArrowPathIcon,
  PlusIcon,
  DocumentIcon,
  XMarkIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  BuildingLibraryIcon,
  UserIcon,
  ClipboardDocumentListIcon,
  ArrowUpIcon,
  ArrowDownIcon,
} from "@heroicons/react/24/outline";

const Statements = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("Bank Accounts");
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [selectedStatement, setSelectedStatement] = useState(null);
  const [showStatementDetail, setShowStatementDetail] = useState(false);

  const {
    getBankAccounts,
    getStatementsByAccount,
    getBankStatements,
    getStatementById,
  } = useInvoiceStore();

  const bankAccounts = useMemo(() => getBankAccounts(), [getBankAccounts]);
  const allStatements = useMemo(() => getBankStatements(), [getBankStatements]);

  const filteredStatements = useMemo(() => {
    let statements = selectedAccount
      ? getStatementsByAccount(selectedAccount.id)
      : allStatements;

    if (activeTab === "Ready For Posting") {
      statements = statements.filter((s) => s.status === "Ready for Posting");
    } else if (activeTab === "Not Ready For Posting") {
      statements = statements.filter((s) => s.status === "Processing Failed");
    }

    if (searchTerm) {
      statements = statements.filter(
        (s) =>
          s.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.bankName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.accountHolder.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.accountId.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    return statements;
  }, [
    selectedAccount,
    allStatements,
    activeTab,
    searchTerm,
    getStatementsByAccount,
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Ready for Posting":
        return "bg-green-100 text-green-700 border-green-200";
      case "Processing Failed":
        return "bg-red-100 text-red-700 border-red-200";
      case "Under Process":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  const formatAmount = (amount, currency = "INR") => {
    if (amount === null || amount === undefined || amount === 0) return "₹0.00";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency,
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return "0 KB";
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round((bytes / Math.pow(1024, i)) * 100) / 100 + " " + sizes[i];
  };

  const viewStatementDetails = (statementId) => {
    const statement = getStatementById(statementId);
    setSelectedStatement(statement);
    setShowStatementDetail(true);
  };

  const StatementDetailModal = () => {
    if (!selectedStatement) return null;

    const debitTransactions = selectedStatement.transactions.filter(
      (t) => t.debit_amount > 0,
    );
    const creditTransactions = selectedStatement.transactions.filter(
      (t) => t.credit_amount > 0,
    );
    const totalDebit = debitTransactions.reduce(
      (sum, t) => sum + (t.debit_amount || 0),
      0,
    );
    const totalCredit = creditTransactions.reduce(
      (sum, t) => sum + (t.credit_amount || 0),
      0,
    );

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="bg-blue-600 text-white p-6 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-semibold">
                {selectedStatement.fileName}
              </h2>
              <p className="text-blue-100 text-sm mt-1">
                {selectedStatement.bankName} • {selectedStatement.accountId}
              </p>
            </div>
            <button
              onClick={() => setShowStatementDetail(false)}
              className="text-white hover:text-gray-200"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>

          <div className="overflow-y-auto max-h-[calc(90vh-100px)]">
            {/* Statement Overview */}
            <div className="p-6 border-b bg-gray-50">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-lg border">
                  <div className="flex items-center space-x-2 mb-2">
                    <CalendarIcon className="w-5 h-5 text-blue-500" />
                    <span className="text-sm font-medium text-gray-600">
                      Statement Period
                    </span>
                  </div>
                  <p className="text-sm text-gray-900">
                    {formatDate(selectedStatement.statementPeriod.start)} -{" "}
                    {formatDate(selectedStatement.statementPeriod.end)}
                  </p>
                </div>

                <div className="bg-white p-4 rounded-lg border">
                  <div className="flex items-center space-x-2 mb-2">
                    <CurrencyDollarIcon className="w-5 h-5 text-green-500" />
                    <span className="text-sm font-medium text-gray-600">
                      Opening Balance
                    </span>
                  </div>
                  <p className="text-lg font-semibold text-gray-900">
                    {formatAmount(
                      selectedStatement.accountSummary.openingBalance,
                      selectedStatement.currency,
                    )}
                  </p>
                </div>

                <div className="bg-white p-4 rounded-lg border">
                  <div className="flex items-center space-x-2 mb-2">
                    <CurrencyDollarIcon className="w-5 h-5 text-blue-500" />
                    <span className="text-sm font-medium text-gray-600">
                      Closing Balance
                    </span>
                  </div>
                  <p className="text-lg font-semibold text-gray-900">
                    {formatAmount(
                      selectedStatement.accountSummary.closingBalance,
                      selectedStatement.currency,
                    )}
                  </p>
                </div>

                <div className="bg-white p-4 rounded-lg border">
                  <div className="flex items-center space-x-2 mb-2">
                    <ClipboardDocumentListIcon className="w-5 h-5 text-purple-500" />
                    <span className="text-sm font-medium text-gray-600">
                      Total Transactions
                    </span>
                  </div>
                  <p className="text-lg font-semibold text-gray-900">
                    {selectedStatement.totalTransactions}
                  </p>
                </div>
              </div>
            </div>

            {/* Account Details */}
            <div className="p-6 border-b">
              <h3 className="text-lg font-semibold mb-4">
                Account Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-600">
                      Bank Name
                    </label>
                    <p className="text-gray-900">
                      {selectedStatement.bankName}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600">
                      Account Holder
                    </label>
                    <p className="text-gray-900">
                      {selectedStatement.accountHolder}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600">
                      Account Number
                    </label>
                    <p className="text-gray-900 font-mono">
                      {selectedStatement.accountId}
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-600">
                      Currency
                    </label>
                    <p className="text-gray-900">
                      {selectedStatement.currency}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600">
                      GSTIN
                    </label>
                    <p className="text-gray-900">
                      {selectedStatement.gstin || "N/A"}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600">
                      File Size
                    </label>
                    <p className="text-gray-900">
                      {formatFileSize(selectedStatement.fileSize)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Transaction Summary */}
            <div className="p-6 border-b bg-gray-50">
              <h3 className="text-lg font-semibold mb-4">
                Transaction Summary
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg border">
                  <div className="flex items-center space-x-2 mb-2">
                    <ArrowDownIcon className="w-5 h-5 text-red-500" />
                    <span className="text-sm font-medium text-gray-600">
                      Total Debits
                    </span>
                  </div>
                  <p className="text-lg font-semibold text-red-600">
                    {formatAmount(totalDebit, selectedStatement.currency)}
                  </p>
                  <p className="text-xs text-gray-500">
                    {debitTransactions.length} transactions
                  </p>
                </div>

                <div className="bg-white p-4 rounded-lg border">
                  <div className="flex items-center space-x-2 mb-2">
                    <ArrowUpIcon className="w-5 h-5 text-green-500" />
                    <span className="text-sm font-medium text-gray-600">
                      Total Credits
                    </span>
                  </div>
                  <p className="text-lg font-semibold text-green-600">
                    {formatAmount(totalCredit, selectedStatement.currency)}
                  </p>
                  <p className="text-xs text-gray-500">
                    {creditTransactions.length} transactions
                  </p>
                </div>

                <div className="bg-white p-4 rounded-lg border">
                  <div className="flex items-center space-x-2 mb-2">
                    <CurrencyDollarIcon className="w-5 h-5 text-blue-500" />
                    <span className="text-sm font-medium text-gray-600">
                      Net Change
                    </span>
                  </div>
                  <p
                    className={`text-lg font-semibold ${totalCredit - totalDebit >= 0 ? "text-green-600" : "text-red-600"}`}
                  >
                    {formatAmount(
                      totalCredit - totalDebit,
                      selectedStatement.currency,
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Transactions List */}
            <div className="p-6">
              <h3 className="text-lg font-semibold mb-4">
                Transaction Details
              </h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Type
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Description
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Reference
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Debit
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Credit
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Balance
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {selectedStatement.transactions.map(
                      (transaction, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                            {formatDate(transaction.date)}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                              {transaction.type || "N/A"}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900 max-w-xs">
                            <div
                              className="truncate"
                              title={transaction.description}
                            >
                              {transaction.description || "No description"}
                            </div>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 font-mono">
                            {transaction.reference || "N/A"}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-right">
                            {transaction.debit_amount > 0 ? (
                              <span className="text-red-600 font-medium">
                                {formatAmount(
                                  transaction.debit_amount,
                                  selectedStatement.currency,
                                )}
                              </span>
                            ) : (
                              "-"
                            )}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-right">
                            {transaction.credit_amount > 0 ? (
                              <span className="text-green-600 font-medium">
                                {formatAmount(
                                  transaction.credit_amount,
                                  selectedStatement.currency,
                                )}
                              </span>
                            ) : (
                              "-"
                            )}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-right text-gray-900 font-medium">
                            {formatAmount(
                              transaction.running_balance,
                              selectedStatement.currency,
                            )}
                          </td>
                        </tr>
                      ),
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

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
          {/* Bank Accounts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-6">
            {/* Add Bank Account Card */}
            <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-6 flex flex-col items-center justify-center hover:border-blue-400 cursor-pointer transition-colors">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <PlusIcon className="w-6 h-6 text-blue-500" />
              </div>
              <span className="text-gray-600 text-sm font-medium">
                Add Bank Account
              </span>
            </div>

            {/* Bank Account Cards */}
            {bankAccounts.map((account) => (
              <div
                key={account.id}
                className={`bg-white rounded-lg border p-6 cursor-pointer transition-all hover:shadow-lg ${
                  selectedAccount?.id === account.id
                    ? "border-blue-500 ring-2 ring-blue-200 shadow-md"
                    : "hover:border-gray-400"
                }`}
                onClick={() =>
                  setSelectedAccount(
                    selectedAccount?.id === account.id ? null : account,
                  )
                }
              >
                <div className="mb-4">
                  <h3
                    className="font-semibold text-gray-900 mb-2 truncate"
                    title={account.name}
                  >
                    {account.name}
                  </h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <BuildingLibraryIcon className="w-4 h-4" />
                      <span className="font-mono text-xs truncate">
                        {account.accountId}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <UserIcon className="w-4 h-4" />
                      <span className="text-xs truncate">
                        {account.accountHolder}
                      </span>
                    </div>
                    <div className="flex justify-between items-center mt-3">
                      <span className="text-xs text-gray-500">
                        {account.statements.length} statement
                        {account.statements.length !== 1 ? "s" : ""}
                      </span>
                      <span className="text-sm font-semibold text-blue-600">
                        {formatAmount(account.totalBalance, account.currency)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Tabs and Statements List */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="flex border-b">
              <button
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === "Bank Accounts"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
                onClick={() => setActiveTab("Bank Accounts")}
              >
                All Statements ({allStatements.length})
              </button>
              <button
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === "Ready For Posting"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
                onClick={() => setActiveTab("Ready For Posting")}
              >
                Ready For Posting (
                {
                  allStatements.filter((s) => s.status === "Ready for Posting")
                    .length
                }
                )
              </button>
              <button
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === "Not Ready For Posting"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
                onClick={() => setActiveTab("Not Ready For Posting")}
              >
                Not Ready For Posting (
                {
                  allStatements.filter((s) => s.status === "Processing Failed")
                    .length
                }
                )
              </button>

              {/* Right side actions */}
              <div className="ml-auto flex items-center space-x-3 px-6">
                <div className="relative">
                  <MagnifyingGlassIcon className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search statements..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <button className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
                  Upload File
                </button>
                <button className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
                  Add Account
                </button>
                <button className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-600 transition-colors">
                  Export
                </button>
              </div>
            </div>

            {/* Selected Account Header */}
            {selectedAccount && (
              <div className="bg-blue-500 text-white p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <span className="font-semibold">
                      {selectedAccount.name}
                    </span>
                    <span>Account: {selectedAccount.accountId}</span>
                    <span>Type: {selectedAccount.accountType}</span>
                    <span>Currency: {selectedAccount.currency}</span>
                  </div>
                  <button
                    onClick={() => setSelectedAccount(null)}
                    className="text-white hover:text-blue-200 transition-colors text-sm"
                  >
                    Show All Accounts
                  </button>
                </div>
              </div>
            )}

            {/* Statements List */}
            <div className="p-6">
              {filteredStatements.length > 0 ? (
                <div className="space-y-4">
                  {filteredStatements.map((statement) => (
                    <div
                      key={statement.id}
                      className="flex items-center justify-between p-5 hover:bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 transition-all"
                    >
                      <div className="flex items-center space-x-4 flex-1">
                        <DocumentIcon className="w-8 h-8 text-blue-500 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-gray-900 truncate mb-1">
                            {statement.fileName}
                          </div>
                          <div className="text-xs text-gray-500 space-y-1">
                            <div className="flex items-center space-x-4">
                              <span className="flex items-center space-x-1">
                                <BuildingLibraryIcon className="w-3 h-3" />
                                <span>{statement.bankName}</span>
                              </span>
                              <span>Account: {statement.accountId}</span>
                              <span>
                                Period:{" "}
                                {formatDate(statement.statementPeriod?.start)} -{" "}
                                {formatDate(statement.statementPeriod?.end)}
                              </span>
                            </div>
                            <div className="flex items-center space-x-4">
                              <span>
                                Transactions: {statement.totalTransactions}
                              </span>
                              <span>
                                Balance:{" "}
                                {formatAmount(
                                  statement.accountSummary.closingBalance,
                                  statement.currency,
                                )}
                              </span>
                              <span>
                                Size: {formatFileSize(statement.fileSize)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(statement.status)}`}
                        >
                          {statement.status}
                        </span>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => viewStatementDetails(statement.id)}
                            className="p-2 hover:bg-blue-100 rounded-full transition-colors"
                            title="View Details"
                          >
                            <EyeIcon className="w-4 h-4 text-blue-600" />
                          </button>
                          <button className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                            <ArrowPathIcon className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <DocumentIcon className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p className="text-lg font-medium">
                    No bank statements found
                  </p>
                  {searchTerm && (
                    <p className="text-sm mt-2">
                      Try adjusting your search terms
                    </p>
                  )}
                  {!allStatements.length && (
                    <p className="text-sm mt-2">
                      Upload bank statements to get started
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Statement Detail Modal */}
      {showStatementDetail && <StatementDetailModal />}
    </div>
  );
};

export default Statements;
