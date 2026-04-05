// import React, { useState } from "react";
// import {
//   Search,
//   Upload,
//   FileText,
//   BarChart3,
//   ChevronLeft,
//   ChevronRight,
//   Eye,
//   Download,
//   MonitorIcon,
//   IndianRupee,
//   IndianRupeeIcon,
//   ReceiptIndianRupeeIcon,
// } from "lucide-react";
// import { Mode } from "@google/genai";
// import UploadCard from "./UploadCard";
// import { DocumentIcon } from "@heroicons/react/24/outline";

// export default function ClientDashboard() {
//   const [activeTab, setActiveTab] = useState("All (40)");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);

//   const tabs = [
//     { name: "All (40)", count: 40, active: true },
//     { name: "Ready for Posting (29)", count: 29, active: false },
//     { name: "Posted (11)", count: 11, active: false },
//     { name: "Discarded (0)", count: 0, active: false },
//   ];

//   const invoiceData = [
//     {
//       id: 1,
//       uploadTime: "31/08/2023 6:...",
//       docId: "24050",
//       fileName: "CCF07182021_0002-0121",
//       status: "Ready for Posting",
//       type: "",
//       partyName: "",
//       postedBy: "",
//       fileSize: "575.00KB",
//       postedTime: "",
//     },
//     {
//       id: 2,
//       uploadTime: "31/08/2023 6:...",
//       docId: "24051",
//       fileName: "CCF07182021_0003-0121",
//       status: "Ready for Posting",
//       type: "",
//       partyName: "",
//       postedBy: "",
//       fileSize: "496.00KB",
//       postedTime: "",
//     },
//   ];

//   const chartData = {
//     invoices: {
//       submitted: 0,
//       ready: 29,
//       posted: 11,
//       exception: 0,
//     },
//     bankStatements: {
//       submitted: 0,
//       verified: 0,
//       exceptions: 0,
//       processed: 0,
//       posted: 0,
//     },
//     posting: {
//       sales: 3,
//       purchases: 6,
//       expenses: 2,
//       other: 6,
//     },
//   };

//   const PieChart = ({ data, title }) => (
//     <div className="bg-white rounded-lg p-6 shadow-sm border">
//       <h3 className="text-gray-700 font-medium mb-4">{title}</h3>
//       <div className="flex items-center justify-center">
//         <div className="relative w-32 h-32">
//           <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
//             <circle
//               cx="18"
//               cy="18"
//               r="16"
//               fill="none"
//               stroke="#e5e7eb"
//               strokeWidth="3"
//             />
//             <circle
//               cx="18"
//               cy="18"
//               r="16"
//               fill="none"
//               stroke="#3b82f6"
//               strokeWidth="3"
//               strokeDasharray={`${
//                 (data.ready / (data.ready + data.posted + data.exception)) * 100
//               } 100`}
//               strokeLinecap="round"
//             />
//           </svg>
//           <div className="absolute inset-0 flex items-center justify-center">
//             <span className="text-xl font-semibold text-gray-700">
//               {data.ready + data.posted || 5}
//             </span>
//           </div>
//         </div>
//       </div>
//       <div className="mt-4 space-y-2">
//         <div className="flex items-center justify-between text-sm">
//           <div className="flex items-center">
//             <div className="w-3 h-3 bg-yellow-400 rounded-full mr-2"></div>
//             <span>Submitted For Processing</span>
//           </div>
//           <span>{data.submitted}</span>
//         </div>
//         <div className="flex items-center justify-between text-sm">
//           <div className="flex items-center">
//             <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
//             <span>Ready for posting</span>
//           </div>
//           <span>{data.ready}</span>
//         </div>
//         <div className="flex items-center justify-between text-sm">
//           <div className="flex items-center">
//             <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
//             <span>Posted</span>
//           </div>
//           <span>{data.posted}</span>
//         </div>
//         <div className="flex items-center justify-between text-sm">
//           <div className="flex items-center">
//             <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
//             <span>Exception</span>
//           </div>
//           <span>{data.exception}</span>
//         </div>
//       </div>
//     </div>
//   );

//   const BarChart = ({ data, title }) => (
//     <div className="bg-white rounded-lg p-6 shadow-sm border">
//       <h3 className="text-gray-700 font-medium mb-4">{title}</h3>
//       <div className="space-y-3">
//         <div className="flex items-center justify-between">
//           <span className="text-sm text-gray-600">Sales</span>
//           <div className="flex items-center flex-1 mx-4">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div
//                 className="bg-green-500 h-2 rounded-full"
//                 style={{ width: `${(data.sales / 17) * 100}%` }}
//               ></div>
//             </div>
//           </div>
//           <span className="text-sm font-medium">{data.sales}</span>
//         </div>
//         <div className="flex items-center justify-between">
//           <span className="text-sm text-gray-600">Purchases</span>
//           <div className="flex items-center flex-1 mx-4">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div
//                 className="bg-orange-500 h-2 rounded-full"
//                 style={{ width: `${(data.purchases / 17) * 100}%` }}
//               ></div>
//             </div>
//           </div>
//           <span className="text-sm font-medium">{data.purchases}</span>
//         </div>
//         <div className="flex items-center justify-between">
//           <span className="text-sm text-gray-600">Expenses</span>
//           <div className="flex items-center flex-1 mx-4">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div
//                 className="bg-red-500 h-2 rounded-full"
//                 style={{ width: `${(data.expenses / 17) * 100}%` }}
//               ></div>
//             </div>
//           </div>
//           <span className="text-sm font-medium">{data.expenses}</span>
//         </div>
//         <div className="flex items-center justify-between">
//           <span className="text-sm text-gray-600">Other</span>
//           <div className="flex items-center flex-1 mx-4">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div
//                 className="bg-gray-500 h-2 rounded-full"
//                 style={{ width: `${(data.other / 17) * 100}%` }}
//               ></div>
//             </div>
//           </div>
//           <span className="text-sm font-medium">{data.other}</span>
//         </div>
//       </div>
//     </div>
//   );

//   const uploadBills = async (files) => {
//     const formData = new FormData();

//     // Change this - append all files with the same key name "files"
//     files.forEach((file) => {
//       formData.append("files", file); // Use "files" instead of "file0", "file1"
//     });

//     const response = await fetch("http://localhost:8000/analyze-finance", {
//       method: "POST",
//       body: formData,
//     });

//     if (!response.ok) {
//       throw new Error(`Upload failed: ${response.statusText}`);
//     }

//     const res = await response.json();
//     console.log(res.segregated_results);
//     return res;
//   };

//   const uploadStatements = async (files) => {
//     const formData = new FormData();

//     // Change this - append all files with the same key name "files"
//     files.forEach((file) => {
//       formData.append("files", file); // Use "files" instead of "file0", "file1"
//     });

//     const response = await fetch("http://localhost:8000/analyze-finance", {
//       method: "POST",
//       body: formData,
//     });

//     if (!response.ok) {
//       throw new Error(`Upload failed: ${response.statusText}`);
//     }

//     return await response.json();
//   };

//   return (
//     <div className="bg-gray-50 min-h-screen p-4">
//       {/* Header */}
//       <div className="flex items-center justify-between mb-6">
//         <h1 className="text-2xl font-semibold text-blue-600 border-blue-600 pb-1">
//           Client Dashboard
//         </h1>
//         <div className="flex items-center space-x-6 bg-gray-50 p-3 rounded-md shadow-sm max-w-xs">
//           <span className="text-sm font-semibold text-gray-700 truncate">
//             SHravan Finance
//           </span>
//           <div className="flex items-center space-x-1 bg-white px-3 py-1 rounded-full shadow-inner">
//             <ReceiptIndianRupeeIcon className="w-5 h-5 text-green-600" />
//             <span className="text-sm font-medium text-green-700">INR</span>
//           </div>
//         </div>
//         {/* <div className="text-sm font-bold mr-7 px-3 py-1 rounded-full bg-purple-600 border text-white">
//           {new Date().toLocaleDateString()}
//         </div> */}
//         <div className="bg-white border border-purple-200 rounded-lg px-4 py-2 shadow-sm">
//           <div className="flex items-center space-x-2">
//             <div className="flex items-center gap-2">
//               <span className="text-xs text-gray-500 font-semibold uppercase tracking-wide">
//                 Today
//               </span>
//               <span className="text-sm font-semibold text-gray-800">
//                 {new Date().toLocaleDateString("en-US", {
//                   month: "short",
//                   day: "numeric",
//                   year: "numeric",
//                 })}
//               </span>
//               <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Charts Row */}
//       <div className="grid grid-cols-3 gap-6 mb-6">
//         <PieChart data={chartData.invoices} title="Invoices" />
//         <PieChart data={chartData.bankStatements} title="Bank Statements" />
//         <BarChart data={chartData.posting} title="Posting" />
//       </div>

//       {/* Tabs */}
//       <div className="bg-white rounded-lg shadow-sm border mb-6">
//         <div className="flex items-center justify-between p-4 border-b">
//           <div className="flex space-x-1">
//             {tabs.map((tab, index) => (
//               <button
//                 key={index}
//                 onClick={() => setActiveTab(tab.name)}
//                 className={`px-4 py-2 text-sm font-medium rounded ${
//                   activeTab === tab.name
//                     ? "bg-blue-500 text-white"
//                     : "text-gray-600 hover:text-gray-800"
//                 }`}
//               >
//                 {tab.name}
//               </button>
//             ))}
//           </div>
//           <div className="flex items-center space-x-2">
//             <div className="relative">
//               <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//               <input
//                 type="text"
//                 placeholder="Search"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               />
//             </div>
//             <button className="bg-green-500 text-white p-2 rounded-md hover:bg-green-600">
//               <Search className="w-4 h-4" />
//             </button>
//           </div>
//         </div>

//         {/* Table */}
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   <input type="checkbox" className="rounded" />
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   S.#
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   Upload Time
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   Doc ID
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   File Name
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   Status
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   Type
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   Party Name
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   Posted By
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   File Size
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   Posted Time
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="bg-white divide-y divide-gray-200">
//               {invoiceData.map((invoice) => (
//                 <tr key={invoice.id} className="hover:bg-gray-50">
//                   <td className="px-6 py-4">
//                     <input type="checkbox" className="rounded" />
//                   </td>
//                   <td className="px-6 py-4 text-sm text-gray-900">
//                     {invoice.id}
//                   </td>
//                   <td className="px-6 py-4 text-sm text-gray-900">
//                     {invoice.uploadTime}
//                   </td>
//                   <td className="px-6 py-4 text-sm text-gray-900">
//                     {invoice.docId}
//                   </td>
//                   <td className="px-6 py-4 text-sm text-gray-900">
//                     {invoice.fileName}
//                   </td>
//                   <td className="px-6 py-4">
//                     <span className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
//                       {invoice.status}
//                     </span>
//                   </td>
//                   <td className="px-6 py-4 text-sm text-gray-900">
//                     {invoice.type}
//                   </td>
//                   <td className="px-6 py-4 text-sm text-gray-900">
//                     {invoice.partyName}
//                   </td>
//                   <td className="px-6 py-4 text-sm text-gray-900">
//                     {invoice.postedBy}
//                   </td>
//                   <td className="px-6 py-4 text-sm text-gray-900">
//                     {invoice.fileSize}
//                   </td>
//                   <td className="px-6 py-4 text-sm text-gray-900">
//                     {invoice.postedTime}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Pagination */}
//         <div className="flex items-center justify-between px-6 py-3 bg-gray-50 border-t">
//           <div className="text-sm text-gray-700">1 to 2 of 40</div>
//           <div className="flex items-center space-x-2">
//             <button className="p-1 rounded hover:bg-gray-200">
//               <ChevronLeft className="w-4 h-4" />
//             </button>
//             <span className="text-sm">Page 1 of 20</span>
//             <button className="p-1 rounded hover:bg-gray-200">
//               <ChevronRight className="w-4 h-4" />
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Upload Cards */}
//       <div className="grid grid-cols-3 gap-6">
//         <UploadCard
//           title="Upload Documents"
//           description="Upload your files here"
//           icon={DocumentIcon}
//           onFileUpload={uploadBills}
//           acceptedTypes=".pdf,.doc,.docx,.jpg,.png"
//           multiple={true}
//         />
//         <UploadCard
//           title="Bank Statements"
//           description="Keep a record of all the statements"
//           icon={FileText}
//           onFileUpload={uploadStatements}
//           acceptedTypes=".pdf,.doc,.docx,.jpg,.png"
//           multiple={true}
//         />
//         <UploadCard
//           title="Financials"
//           description="Keep a track of all your progress and documents"
//           icon={BarChart3}
//         />
//       </div>
//     </div>
//   );
// }

// import React, { useState } from "react";
// import {
//   Search,
//   Upload,
//   FileText,
//   BarChart3,
//   ChevronLeft,
//   ChevronRight,
//   Eye,
//   Download,
//   MonitorIcon,
//   IndianRupee,
//   IndianRupeeIcon,
//   ReceiptIndianRupeeIcon,
// } from "lucide-react";
// import UploadCard from "./UploadCard";
// import { DocumentIcon } from "@heroicons/react/24/outline";

// export default function ClientDashboard() {
//   const [activeTab, setActiveTab] = useState("All (40)");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);

//   // Add state for backend integration
//   const [processedDocuments, setProcessedDocuments] = useState([]);
//   const [processingStats, setProcessingStats] = useState(null);

//   const tabs = [
//     { name: "All (40)", count: 40, active: true },
//     { name: "Ready for Posting (29)", count: 29, active: false },
//     { name: "Posted (11)", count: 11, active: false },
//     { name: "Discarded (0)", count: 0, active: false },
//   ];

//   const invoiceData = [
//     {
//       id: 1,
//       uploadTime: "31/08/2023 6:...",
//       docId: "24050",
//       fileName: "CCF07182021_0002-0121",
//       status: "Ready for Posting",
//       type: "",
//       partyName: "",
//       postedBy: "",
//       fileSize: "575.00KB",
//       postedTime: "",
//     },
//     {
//       id: 2,
//       uploadTime: "31/08/2023 6:...",
//       docId: "24051",
//       fileName: "CCF07182021_0003-0121",
//       status: "Ready for Posting",
//       type: "",
//       partyName: "",
//       postedBy: "",
//       fileSize: "496.00KB",
//       postedTime: "",
//     },
//   ];

//   // Update chartData to use processing stats
//   const chartData = {
//     invoices: {
//       submitted: processingStats?.total || 0,
//       ready: processingStats?.successful || 29,
//       posted: 11,
//       exception: processingStats?.failed || 0,
//     },
//     bankStatements: {
//       submitted: 0,
//       verified: 0,
//       exceptions: 0,
//       processed: 0,
//       posted: 0,
//     },
//     posting: {
//       sales: 3,
//       purchases: 6,
//       expenses: 2,
//       other: 6,
//     },
//   };

//   const PieChart = ({ data, title }) => (
//     <div className="bg-white rounded-lg p-6 shadow-sm border">
//       <h3 className="text-gray-700 font-medium mb-4">{title}</h3>
//       <div className="flex items-center justify-center">
//         <div className="relative w-32 h-32">
//           <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
//             <circle
//               cx="18"
//               cy="18"
//               r="16"
//               fill="none"
//               stroke="#e5e7eb"
//               strokeWidth="3"
//             />
//             <circle
//               cx="18"
//               cy="18"
//               r="16"
//               fill="none"
//               stroke="#3b82f6"
//               strokeWidth="3"
//               strokeDasharray={`${
//                 (data.ready / (data.ready + data.posted + data.exception)) * 100
//               } 100`}
//               strokeLinecap="round"
//             />
//           </svg>
//           <div className="absolute inset-0 flex items-center justify-center">
//             <span className="text-xl font-semibold text-gray-700">
//               {data.ready + data.posted || 5}
//             </span>
//           </div>
//         </div>
//       </div>
//       <div className="mt-4 space-y-2">
//         <div className="flex items-center justify-between text-sm">
//           <div className="flex items-center">
//             <div className="w-3 h-3 bg-yellow-400 rounded-full mr-2"></div>
//             <span>Submitted For Processing</span>
//           </div>
//           <span>{data.submitted}</span>
//         </div>
//         <div className="flex items-center justify-between text-sm">
//           <div className="flex items-center">
//             <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
//             <span>Ready for posting</span>
//           </div>
//           <span>{data.ready}</span>
//         </div>
//         <div className="flex items-center justify-between text-sm">
//           <div className="flex items-center">
//             <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
//             <span>Posted</span>
//           </div>
//           <span>{data.posted}</span>
//         </div>
//         <div className="flex items-center justify-between text-sm">
//           <div className="flex items-center">
//             <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
//             <span>Exception</span>
//           </div>
//           <span>{data.exception}</span>
//         </div>
//       </div>
//     </div>
//   );

//   const BarChart = ({ data, title }) => (
//     <div className="bg-white rounded-lg p-6 shadow-sm border">
//       <h3 className="text-gray-700 font-medium mb-4">{title}</h3>
//       <div className="space-y-3">
//         <div className="flex items-center justify-between">
//           <span className="text-sm text-gray-600">Sales</span>
//           <div className="flex items-center flex-1 mx-4">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div
//                 className="bg-green-500 h-2 rounded-full"
//                 style={{ width: `${(data.sales / 17) * 100}%` }}
//               ></div>
//             </div>
//           </div>
//           <span className="text-sm font-medium">{data.sales}</span>
//         </div>
//         <div className="flex items-center justify-between">
//           <span className="text-sm text-gray-600">Purchases</span>
//           <div className="flex items-center flex-1 mx-4">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div
//                 className="bg-orange-500 h-2 rounded-full"
//                 style={{ width: `${(data.purchases / 17) * 100}%` }}
//               ></div>
//             </div>
//           </div>
//           <span className="text-sm font-medium">{data.purchases}</span>
//         </div>
//         <div className="flex items-center justify-between">
//           <span className="text-sm text-gray-600">Expenses</span>
//           <div className="flex items-center flex-1 mx-4">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div
//                 className="bg-red-500 h-2 rounded-full"
//                 style={{ width: `${(data.expenses / 17) * 100}%` }}
//               ></div>
//             </div>
//           </div>
//           <span className="text-sm font-medium">{data.expenses}</span>
//         </div>
//         <div className="flex items-center justify-between">
//           <span className="text-sm text-gray-600">Other</span>
//           <div className="flex items-center flex-1 mx-4">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div
//                 className="bg-gray-500 h-2 rounded-full"
//                 style={{ width: `${(data.other / 17) * 100}%` }}
//               ></div>
//             </div>
//           </div>
//           <span className="text-sm font-medium">{data.other}</span>
//         </div>
//       </div>
//     </div>
//   );

//   // Updated upload function to handle results
//   const uploadBills = async (files) => {
//     const formData = new FormData();

//     files.forEach((file) => {
//       formData.append("files", file);
//     });

//     const response = await fetch("http://localhost:8000/analyze-finance", {
//       method: "POST",
//       body: formData,
//     });

//     if (!response.ok) {
//       throw new Error(`Upload failed: ${response.statusText}`);
//     }

//     const res = await response.json();
//     console.log(res.segregated_results);

//     // Process and add new documents to the table
//     handleUploadResults(res);

//     return res;
//   };

//   const uploadStatements = async (files) => {
//     const formData = new FormData();

//     files.forEach((file) => {
//       formData.append("files", file);
//     });

//     const response = await fetch("http://localhost:8000/analyze-finance", {
//       method: "POST",
//       body: formData,
//     });

//     if (!response.ok) {
//       throw new Error(`Upload failed: ${response.statusText}`);
//     }

//     const res = await response.json();

//     // Process and add new documents to the table
//     handleUploadResults(res);

//     return res;
//   };

//   // Add function to handle upload results
//   const handleUploadResults = (results) => {
//     // Update processing stats
//     setProcessingStats({
//       successful: results.successful || 0,
//       failed: results.failed || 0,
//       total: (results.successful || 0) + (results.failed || 0)
//     });

//     // Convert processed documents to table format
//     const newDocuments = [];
//     Object.entries(results.segregated_results || {}).forEach(([type, docs]) => {
//       docs.forEach((doc, index) => {
//         newDocuments.push({
//           id: processedDocuments.length + invoiceData.length + newDocuments.length + 1,
//           uploadTime: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString().slice(0, -3) + "...",
//           docId: `DOC${(24050 + processedDocuments.length + newDocuments.length + 1)}`,
//           fileName: doc.filename || `Document_${index + 1}`,
//           status: doc.success ? "Ready for Posting" : "Processing Failed",
//           type: type.replace('_', ' ').toUpperCase(),
//           partyName: "",
//           postedBy: "",
//           fileSize: doc.file_size ? `${(doc.file_size / 1024).toFixed(2)}KB` : "0KB",
//           postedTime: "",
//         });
//       });
//     });

//     // Add new documents to the state
//     setProcessedDocuments(prev => [...newDocuments, ...prev]);
//   };

//   // Combine processed documents with original data for display
//   const allDocuments = [...processedDocuments, ...invoiceData];

//   return (
//     <div className="bg-gray-50 min-h-screen p-4">
//       {/* Header */}
//       <div className="flex items-center justify-between mb-6">
//         <h1 className="text-2xl font-semibold text-blue-600 border-blue-600 pb-1">
//           Client Dashboard
//         </h1>
//         <div className="flex items-center space-x-6 bg-gray-50 p-3 rounded-md shadow-sm max-w-xs">
//           <span className="text-sm font-semibold text-gray-700 truncate">
//             SHravan Finance
//           </span>
//           <div className="flex items-center space-x-1 bg-white px-3 py-1 rounded-full shadow-inner">
//             <ReceiptIndianRupeeIcon className="w-5 h-5 text-green-600" />
//             <span className="text-sm font-medium text-green-700">INR</span>
//           </div>
//         </div>
//         <div className="bg-white border border-purple-200 rounded-lg px-4 py-2 shadow-sm">
//           <div className="flex items-center space-x-2">
//             <div className="flex items-center gap-2">
//               <span className="text-xs text-gray-500 font-semibold uppercase tracking-wide">
//                 Today
//               </span>
//               <span className="text-sm font-semibold text-gray-800">
//                 {new Date().toLocaleDateString("en-US", {
//                   month: "short",
//                   day: "numeric",
//                   year: "numeric",
//                 })}
//               </span>
//               <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Charts Row */}
//       <div className="grid grid-cols-3 gap-6 mb-6">
//         <PieChart data={chartData.invoices} title="Invoices" />
//         <PieChart data={chartData.bankStatements} title="Bank Statements" />
//         <BarChart data={chartData.posting} title="Posting" />
//       </div>

//       {/* Upload Cards */}
//       <div className="grid grid-cols-3 gap-6">
//         <UploadCard
//           title="Upload Documents"
//           description="Upload your files here"
//           icon={DocumentIcon}
//           onFileUpload={uploadBills}
//           acceptedTypes=".pdf,.doc,.docx,.jpg,.png"
//           multiple={true}
//         />
//         <UploadCard
//           title="Bank Statements"
//           description="Keep a record of all the statements"
//           icon={FileText}
//           onFileUpload={uploadStatements}
//           acceptedTypes=".pdf,.doc,.docx,.jpg,.png"
//           multiple={true}
//         />
//         <UploadCard
//           title="Financials"
//           description="Keep a track of all your progress and documents"
//           icon={BarChart3}
//         />
//       </div>
//     </div>
//   );
// }

//  {/* Tabs */}
// <div className="bg-white rounded-lg shadow-sm border mb-6">
//   <div className="flex items-center justify-between p-4 border-b">
//     <div className="flex space-x-1">
//       {tabs.map((tab, index) => (
//         <button
//           key={index}
//           onClick={() => setActiveTab(tab.name)}
//           className={`px-4 py-2 text-sm font-medium rounded ${
//             activeTab === tab.name
//               ? "bg-blue-500 text-white"
//               : "text-gray-600 hover:text-gray-800"
//           }`}
//         >
//           {tab.name}
//         </button>
//       ))}
//     </div>
//     <div className="flex items-center space-x-2">
//       <div className="relative">
//         <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//         <input
//           type="text"
//           placeholder="Search"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//         />
//       </div>
//       <button className="bg-green-500 text-white p-2 rounded-md hover:bg-green-600">
//         <Search className="w-4 h-4" />
//       </button>
//     </div>
//   </div>

//   {/* Table */}
//   <div className="overflow-x-auto">
//     <table className="w-full">
//       <thead className="bg-gray-50">
//         <tr>
//           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//             <input type="checkbox" className="rounded" />
//           </th>
//           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//             S.#
//           </th>
//           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//             Upload Time
//           </th>
//           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//             Doc ID
//           </th>
//           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//             File Name
//           </th>
//           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//             Status
//           </th>
//           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//             Type
//           </th>
//           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//             Party Name
//           </th>
//           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//             Posted By
//           </th>
//           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//             File Size
//           </th>
//           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//             Posted Time
//           </th>
//         </tr>
//       </thead>
//       <tbody className="bg-white divide-y divide-gray-200">
//         {allDocuments.map((invoice) => (
//           <tr key={invoice.id} className="hover:bg-gray-50">
//             <td className="px-6 py-4">
//               <input type="checkbox" className="rounded" />
//             </td>
//             <td className="px-6 py-4 text-sm text-gray-900">
//               {invoice.id}
//             </td>
//             <td className="px-6 py-4 text-sm text-gray-900">
//               {invoice.uploadTime}
//             </td>
//             <td className="px-6 py-4 text-sm text-gray-900">
//               {invoice.docId}
//             </td>
//             <td className="px-6 py-4 text-sm text-gray-900">
//               {invoice.fileName}
//             </td>
//             <td className="px-6 py-4">
//               <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
//                 invoice.status === 'Ready for Posting'
//                   ? 'bg-blue-100 text-blue-800'
//                   : invoice.status === 'Processing Failed'
//                   ? 'bg-red-100 text-red-800'
//                   : 'bg-blue-100 text-blue-800'
//               }`}>
//                 {invoice.status}
//               </span>
//             </td>
//             <td className="px-6 py-4 text-sm text-gray-900">
//               {invoice.type}
//             </td>
//             <td className="px-6 py-4 text-sm text-gray-900">
//               {invoice.partyName}
//             </td>
//             <td className="px-6 py-4 text-sm text-gray-900">
//               {invoice.postedBy}
//             </td>
//             <td className="px-6 py-4 text-sm text-gray-900">
//               {invoice.fileSize}
//             </td>
//             <td className="px-6 py-4 text-sm text-gray-900">
//               {invoice.postedTime}
//             </td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   </div>

//   {/* Pagination */}
//   <div className="flex items-center justify-between px-6 py-3 bg-gray-50 border-t">
//     <div className="text-sm text-gray-700">1 to {allDocuments.length} of {allDocuments.length}</div>
//     <div className="flex items-center space-x-2">
//       <button className="p-1 rounded hover:bg-gray-200">
//         <ChevronLeft className="w-4 h-4" />
//       </button>
//       <span className="text-sm">Page 1 of 1</span>
//       <button className="p-1 rounded hover:bg-gray-200">
//         <ChevronRight className="w-4 h-4" />
//       </button>
//     </div>
//   </div>
// </div>

// import React, { useState } from "react";
// import {
//   Search,
//   Upload,
//   FileText,
//   BarChart3,
//   ChevronLeft,
//   ChevronRight,
//   Eye,
//   Download,
//   MonitorIcon,
//   IndianRupee,
//   IndianRupeeIcon,
//   ReceiptIndianRupeeIcon,
// } from "lucide-react";
// import UploadCard from "./UploadCard";
// import { DocumentIcon } from "@heroicons/react/24/outline";
// import { useInvoiceStore } from "../../store/invoiceStore"; // Adjust path as needed

// export default function ClientDashboard() {
//   const [activeTab, setActiveTab] = useState("All (40)");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);

//   // Use Zustand store
//   const {
//     processedDocuments,
//     processingStats,
//     processUploadResults,
//     addProcessedDocuments,
//     setProcessingStats,
//   } = useInvoiceStore();

//   const tabs = [
//     { name: "All (40)", count: 40, active: true },
//     { name: "Ready for Posting (29)", count: 29, active: false },
//     { name: "Posted (11)", count: 11, active: false },
//     { name: "Discarded (0)", count: 0, active: false },
//   ];

//   const invoiceData = [
//     {
//       id: 1,
//       uploadTime: "31/08/2023 6:...",
//       docId: "24050",
//       fileName: "CCF07182021_0002-0121",
//       status: "Ready for Posting",
//       type: "",
//       partyName: "",
//       postedBy: "",
//       fileSize: "575.00KB",
//       postedTime: "",
//     },
//     {
//       id: 2,
//       uploadTime: "31/08/2023 6:...",
//       docId: "24051",
//       fileName: "CCF07182021_0003-0121",
//       status: "Ready for Posting",
//       type: "",
//       partyName: "",
//       postedBy: "",
//       fileSize: "496.00KB",
//       postedTime: "",
//     },
//   ];

//   // Update chartData to use processing stats from store
//   const chartData = {
//     invoices: {
//       submitted: processingStats?.total || 0,
//       ready: processingStats?.successful || 29,
//       posted: 11,
//       exception: processingStats?.failed || 0,
//     },
//     bankStatements: {
//       submitted: 0,
//       verified: 0,
//       exceptions: 0,
//       processed: 0,
//       posted: 0,
//     },
//     posting: {
//       sales: 3,
//       purchases: 6,
//       expenses: 2,
//       other: 6,
//     },
//   };

//   const PieChart = ({ data, title }) => (
//     <div className="bg-white rounded-lg p-6 shadow-sm border">
//       <h3 className="text-gray-700 font-medium mb-4">{title}</h3>
//       <div className="flex items-center justify-center">
//         <div className="relative w-32 h-32">
//           <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
//             <circle
//               cx="18"
//               cy="18"
//               r="16"
//               fill="none"
//               stroke="#e5e7eb"
//               strokeWidth="3"
//             />
//             <circle
//               cx="18"
//               cy="18"
//               r="16"
//               fill="none"
//               stroke="#3b82f6"
//               strokeWidth="3"
//               strokeDasharray={`${
//                 (data.ready / (data.ready + data.posted + data.exception)) * 100
//               } 100`}
//               strokeLinecap="round"
//             />
//           </svg>
//           <div className="absolute inset-0 flex items-center justify-center">
//             <span className="text-xl font-semibold text-gray-700">
//               {data.ready + data.posted || 5}
//             </span>
//           </div>
//         </div>
//       </div>
//       <div className="mt-4 space-y-2">
//         <div className="flex items-center justify-between text-sm">
//           <div className="flex items-center">
//             <div className="w-3 h-3 bg-yellow-400 rounded-full mr-2"></div>
//             <span>Submitted For Processing</span>
//           </div>
//           <span>{data.submitted}</span>
//         </div>
//         <div className="flex items-center justify-between text-sm">
//           <div className="flex items-center">
//             <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
//             <span>Ready for posting</span>
//           </div>
//           <span>{data.ready}</span>
//         </div>
//         <div className="flex items-center justify-between text-sm">
//           <div className="flex items-center">
//             <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
//             <span>Posted</span>
//           </div>
//           <span>{data.posted}</span>
//         </div>
//         <div className="flex items-center justify-between text-sm">
//           <div className="flex items-center">
//             <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
//             <span>Exception</span>
//           </div>
//           <span>{data.exception}</span>
//         </div>
//       </div>
//     </div>
//   );

//   const BarChart = ({ data, title }) => (
//     <div className="bg-white rounded-lg p-6 shadow-sm border">
//       <h3 className="text-gray-700 font-medium mb-4">{title}</h3>
//       <div className="space-y-3">
//         <div className="flex items-center justify-between">
//           <span className="text-sm text-gray-600">Sales</span>
//           <div className="flex items-center flex-1 mx-4">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div
//                 className="bg-green-500 h-2 rounded-full"
//                 style={{ width: `${(data.sales / 17) * 100}%` }}
//               ></div>
//             </div>
//           </div>
//           <span className="text-sm font-medium">{data.sales}</span>
//         </div>
//         <div className="flex items-center justify-between">
//           <span className="text-sm text-gray-600">Purchases</span>
//           <div className="flex items-center flex-1 mx-4">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div
//                 className="bg-orange-500 h-2 rounded-full"
//                 style={{ width: `${(data.purchases / 17) * 100}%` }}
//               ></div>
//             </div>
//           </div>
//           <span className="text-sm font-medium">{data.purchases}</span>
//         </div>
//         <div className="flex items-center justify-between">
//           <span className="text-sm text-gray-600">Expenses</span>
//           <div className="flex items-center flex-1 mx-4">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div
//                 className="bg-red-500 h-2 rounded-full"
//                 style={{ width: `${(data.expenses / 17) * 100}%` }}
//               ></div>
//             </div>
//           </div>
//           <span className="text-sm font-medium">{data.expenses}</span>
//         </div>
//         <div className="flex items-center justify-between">
//           <span className="text-sm text-gray-600">Other</span>
//           <div className="flex items-center flex-1 mx-4">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div
//                 className="bg-gray-500 h-2 rounded-full"
//                 style={{ width: `${(data.other / 17) * 100}%` }}
//               ></div>
//             </div>
//           </div>
//           <span className="text-sm font-medium">{data.other}</span>
//         </div>
//       </div>
//     </div>
//   );

//   // Updated upload function to use Zustand store
//   const uploadBills = async (files) => {
//     const formData = new FormData();

//     files.forEach((file) => {
//       formData.append("files", file);
//     });

//     const response = await fetch("http://localhost:8000/analyze-finance", {
//       method: "POST",
//       body: formData,
//     });

//     if (!response.ok) {
//       throw new Error(`Upload failed: ${response.statusText}`);
//     }

//     const res = await response.json();
//     console.log("API Response:", res.segregated_results);

//     // Use Zustand store to process results
//     processUploadResults(res);

//     return res;
//   };

//   const uploadStatements = async (files) => {
//     const formData = new FormData();

//     files.forEach((file) => {
//       formData.append("files", file);
//     });

//     const response = await fetch("http://localhost:8000/analyze-finance", {
//       method: "POST",
//       body: formData,
//     });

//     if (!response.ok) {
//       throw new Error(`Upload failed: ${response.statusText}`);
//     }

//     const res = await response.json();

//     // Use Zustand store to process results
//     processUploadResults(res);

//     return res;
//   };

//   // Combine processed documents from store with original data for display
//   const allDocuments = [...processedDocuments, ...invoiceData];

//   return (
//     <div className="bg-gray-50 min-h-screen p-4">
//       {/* Header */}
//       <div className="flex items-center justify-between mb-6">
//         <h1 className="text-2xl font-semibold text-blue-600 border-blue-600 pb-1">
//           Client Dashboard
//         </h1>
//         <div className="flex items-center space-x-6 bg-gray-50 p-3 rounded-md shadow-sm max-w-xs">
//           <span className="text-sm font-semibold text-gray-700 truncate">
//             SHravan Finance
//           </span>
//           <div className="flex items-center space-x-1 bg-white px-3 py-1 rounded-full shadow-inner">
//             <ReceiptIndianRupeeIcon className="w-5 h-5 text-green-600" />
//             <span className="text-sm font-medium text-green-700">INR</span>
//           </div>
//         </div>
//         <div className="bg-white border border-purple-200 rounded-lg px-4 py-2 shadow-sm">
//           <div className="flex items-center space-x-2">
//             <div className="flex items-center gap-2">
//               <span className="text-xs text-gray-500 font-semibold uppercase tracking-wide">
//                 Today
//               </span>
//               <span className="text-sm font-semibold text-gray-800">
//                 {new Date().toLocaleDateString("en-US", {
//                   month: "short",
//                   day: "numeric",
//                   year: "numeric",
//                 })}
//               </span>
//               <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Charts Row */}
//       <div className="grid grid-cols-3 gap-6 mb-6">
//         <PieChart data={chartData.invoices} title="Invoices" />
//         <PieChart data={chartData.bankStatements} title="Bank Statements" />
//         <BarChart data={chartData.posting} title="Posting" />
//       </div>

//       {/* Upload Cards */}
//       <div className="grid grid-cols-3 gap-6">
//         <UploadCard
//           title="Upload Documents"
//           description="Upload your files here"
//           icon={DocumentIcon}
//           onFileUpload={uploadBills}
//           acceptedTypes=".pdf,.doc,.docx,.jpg,.png"
//           multiple={true}
//         />
//         <UploadCard
//           title="Bank Statements"
//           description="Keep a record of all the statements"
//           icon={FileText}
//           onFileUpload={uploadStatements}
//           acceptedTypes=".pdf,.doc,.docx,.jpg,.png"
//           multiple={true}
//         />
//         <UploadCard
//           title="Financials"
//           description="Keep a track of all your progress and documents"
//           icon={BarChart3}
//         />
//       </div>
//     </div>
//   );
// }

// import React, { useState } from "react";
// import {
//   Search,
//   Upload,
//   FileText,
//   BarChart3,
//   ChevronLeft,
//   ChevronRight,
//   Eye,
//   Download,
//   MonitorIcon,
//   IndianRupee,
//   IndianRupeeIcon,
//   ReceiptIndianRupeeIcon,
// } from "lucide-react";
// import UploadCard from "./UploadCard";
// import DocumentVerificationModal from "./DocumentVerificationModal"; // Import the new modal
// import { DocumentIcon } from "@heroicons/react/24/outline";
// import { useInvoiceStore } from "../../store/invoiceStore";

// export default function ClientDashboard() {
//   const [activeTab, setActiveTab] = useState("All (40)");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);

//   // Modal state
//   const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);
//   const [currentDocumentForVerification, setCurrentDocumentForVerification] = useState(null);
//   const [pendingApiResults, setPendingApiResults] = useState(null);

//   // Use Zustand store
//   const {
//     processedDocuments,
//     processingStats,
//     processUploadResults,
//     addProcessedDocuments,
//     setProcessingStats,
//   } = useInvoiceStore();

//   const tabs = [
//     { name: "All (40)", count: 40, active: true },
//     { name: "Ready for Posting (29)", count: 29, active: false },
//     { name: "Posted (11)", count: 11, active: false },
//     { name: "Discarded (0)", count: 0, active: false },
//   ];

//   const invoiceData = [
//     {
//       id: 1,
//       uploadTime: "31/08/2023 6:...",
//       docId: "24050",
//       fileName: "CCF07182021_0002-0121",
//       status: "Ready for Posting",
//       type: "",
//       partyName: "",
//       postedBy: "",
//       fileSize: "575.00KB",
//       postedTime: "",
//     },
//     {
//       id: 2,
//       uploadTime: "31/08/2023 6:...",
//       docId: "24051",
//       fileName: "CCF07182021_0003-0121",
//       status: "Ready for Posting",
//       type: "",
//       partyName: "",
//       postedBy: "",
//       fileSize: "496.00KB",
//       postedTime: "",
//     },
//   ];

//   // Update chartData to use processing stats from store
//   const chartData = {
//     invoices: {
//       submitted: processingStats?.total || 0,
//       ready: processingStats?.successful || 29,
//       posted: 11,
//       exception: processingStats?.failed || 0,
//     },
//     bankStatements: {
//       submitted: 0,
//       verified: 0,
//       exceptions: 0,
//       processed: 0,
//       posted: 0,
//     },
//     posting: {
//       sales: 3,
//       purchases: 6,
//       expenses: 2,
//       other: 6,
//     },
//   };

//   // Modal handlers
//   const handleDocumentVerification = (apiResults, files) => {
//     // Store the API results and open modal for first document
//     setPendingApiResults({ apiResults, files });

//     // Get first document to verify
//     const firstDocType = Object.keys(apiResults.segregated_results)[0];
//     const firstDoc = apiResults.segregated_results[firstDocType];
//     const firstFile = files; // Assuming files array corresponds to documents

//     setCurrentDocumentForVerification({
//       ...firstDoc,
//       file: firstFile,
//       documentIndex: 0,
//       documentType: firstDocType,
//       totalDocuments: Object.values(apiResults.segregated_results).flat().length
//     });

//     setIsVerificationModalOpen(true);
//   };

//   const handleVerificationConfirm = (verifiedDocument) => {
//     // Update the document in pending results
//     const { apiResults, files } = pendingApiResults;
//     const { documentType, documentIndex } = currentDocumentForVerification;

//     // Update the document with verified data
//     apiResults.segregated_results[documentType][documentIndex] = {
//       ...verifiedDocument,
//       file: undefined // Remove file reference for storage
//     };

//     // Check if there are more documents to verify
//     const allDocs = Object.values(apiResults.segregated_results).flat();
//     const nextIndex = currentDocumentForVerification.documentIndex + 1;

//     if (nextIndex < allDocs.length) {
//       // Find next document
//       let currentCount = 0;
//       let nextDoc = null;
//       let nextDocType = null;
//       let nextDocIndex = 0;

//       for (const [docType, docs] of Object.entries(apiResults.segregated_results)) {
//         for (let i = 0; i < docs.length; i++) {
//           if (currentCount === nextIndex) {
//             nextDoc = docs[i];
//             nextDocType = docType;
//             nextDocIndex = i;
//             break;
//           }
//           currentCount++;
//         }
//         if (nextDoc) break;
//       }

//       setCurrentDocumentForVerification({
//         ...nextDoc,
//         file: files[nextIndex] || files[0], // Fallback to first file if index mismatch
//         documentIndex: nextIndex,
//         documentType: nextDocType,
//         totalDocuments: allDocs.length
//       });
//     } else {
//       // All documents verified, process and store
//       processUploadResults(apiResults);
//       setIsVerificationModalOpen(false);
//       setCurrentDocumentForVerification(null);
//       setPendingApiResults(null);
//     }
//   };

//   const handleVerificationCancel = () => {
//     setIsVerificationModalOpen(false);
//     setCurrentDocumentForVerification(null);
//     setPendingApiResults(null);
//   };

//   const PieChart = ({ data, title }) => (
//     <div className="bg-white rounded-lg p-6 shadow-sm border">
//       <h3 className="text-gray-700 font-medium mb-4">{title}</h3>
//       <div className="flex items-center justify-center">
//         <div className="relative w-32 h-32">
//           <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
//             <circle
//               cx="18"
//               cy="18"
//               r="16"
//               fill="none"
//               stroke="#e5e7eb"
//               strokeWidth="3"
//             />
//             <circle
//               cx="18"
//               cy="18"
//               r="16"
//               fill="none"
//               stroke="#3b82f6"
//               strokeWidth="3"
//               strokeDasharray={`${
//                 (data.ready / (data.ready + data.posted + data.exception)) * 100
//               } 100`}
//               strokeLinecap="round"
//             />
//           </svg>
//           <div className="absolute inset-0 flex items-center justify-center">
//             <span className="text-xl font-semibold text-gray-700">
//               {data.ready + data.posted || 5}
//             </span>
//           </div>
//         </div>
//       </div>
//       <div className="mt-4 space-y-2">
//         <div className="flex items-center justify-between text-sm">
//           <div className="flex items-center">
//             <div className="w-3 h-3 bg-yellow-400 rounded-full mr-2"></div>
//             <span>Submitted For Processing</span>
//           </div>
//           <span>{data.submitted}</span>
//         </div>
//         <div className="flex items-center justify-between text-sm">
//           <div className="flex items-center">
//             <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
//             <span>Ready for posting</span>
//           </div>
//           <span>{data.ready}</span>
//         </div>
//         <div className="flex items-center justify-between text-sm">
//           <div className="flex items-center">
//             <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
//             <span>Posted</span>
//           </div>
//           <span>{data.posted}</span>
//         </div>
//         <div className="flex items-center justify-between text-sm">
//           <div className="flex items-center">
//             <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
//             <span>Exception</span>
//           </div>
//           <span>{data.exception}</span>
//         </div>
//       </div>
//     </div>
//   );

//   const BarChart = ({ data, title }) => (
//     <div className="bg-white rounded-lg p-6 shadow-sm border">
//       <h3 className="text-gray-700 font-medium mb-4">{title}</h3>
//       <div className="space-y-3">
//         <div className="flex items-center justify-between">
//           <span className="text-sm text-gray-600">Sales</span>
//           <div className="flex items-center flex-1 mx-4">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div
//                 className="bg-green-500 h-2 rounded-full"
//                 style={{ width: `${(data.sales / 17) * 100}%` }}
//               ></div>
//             </div>
//           </div>
//           <span className="text-sm font-medium">{data.sales}</span>
//         </div>
//         <div className="flex items-center justify-between">
//           <span className="text-sm text-gray-600">Purchases</span>
//           <div className="flex items-center flex-1 mx-4">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div
//                 className="bg-orange-500 h-2 rounded-full"
//                 style={{ width: `${(data.purchases / 17) * 100}%` }}
//               ></div>
//             </div>
//           </div>
//           <span className="text-sm font-medium">{data.purchases}</span>
//         </div>
//         <div className="flex items-center justify-between">
//           <span className="text-sm text-gray-600">Expenses</span>
//           <div className="flex items-center flex-1 mx-4">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div
//                 className="bg-red-500 h-2 rounded-full"
//                 style={{ width: `${(data.expenses / 17) * 100}%` }}
//               ></div>
//             </div>
//           </div>
//           <span className="text-sm font-medium">{data.expenses}</span>
//         </div>
//         <div className="flex items-center justify-between">
//           <span className="text-sm text-gray-600">Other</span>
//           <div className="flex items-center flex-1 mx-4">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div
//                 className="bg-gray-500 h-2 rounded-full"
//                 style={{ width: `${(data.other / 17) * 100}%` }}
//               ></div>
//             </div>
//           </div>
//           <span className="text-sm font-medium">{data.other}</span>
//         </div>
//       </div>
//     </div>
//   );

//   // Updated upload functions to trigger verification
//   const uploadBills = async (files) => {
//     const formData = new FormData();

//     files.forEach((file) => {
//       formData.append("files", file);
//     });

//     const response = await fetch("http://localhost:8000/analyze-finance", {
//       method: "POST",
//       body: formData,
//     });

//     if (!response.ok) {
//       throw new Error(`Upload failed: ${response.statusText}`);
//     }

//     const res = await response.json();
//     console.log("API Response:", res.segregated_results);

//     // Instead of directly processing, open verification modal
//     handleDocumentVerification(res, files);

//     return res;
//   };

//   const uploadStatements = async (files) => {
//     const formData = new FormData();

//     files.forEach((file) => {
//       formData.append("files", file);
//     });

//     const response = await fetch("http://localhost:8000/analyze-finance", {
//       method: "POST",
//       body: formData,
//     });

//     if (!response.ok) {
//       throw new Error(`Upload failed: ${response.statusText}`);
//     }

//     const res = await response.json();

//     // Instead of directly processing, open verification modal
//     handleDocumentVerification(res, files);

//     return res;
//   };

//   // Combine processed documents from store with original data for display
//   const allDocuments = [...processedDocuments, ...invoiceData];

//   return (
//     <div className="bg-gray-50 min-h-screen p-4">
//       {/* Header */}
//       <div className="flex items-center justify-between mb-6">
//         <h1 className="text-2xl font-semibold text-blue-600 border-blue-600 pb-1">
//           Client Dashboard
//         </h1>
//         <div className="flex items-center space-x-6 bg-gray-50 p-3 rounded-md shadow-sm max-w-xs">
//           <span className="text-sm font-semibold text-gray-700 truncate">
//             SHravan Finance
//           </span>
//           <div className="flex items-center space-x-1 bg-white px-3 py-1 rounded-full shadow-inner">
//             <ReceiptIndianRupeeIcon className="w-5 h-5 text-green-600" />
//             <span className="text-sm font-medium text-green-700">INR</span>
//           </div>
//         </div>
//         <div className="bg-white border border-purple-200 rounded-lg px-4 py-2 shadow-sm">
//           <div className="flex items-center space-x-2">
//             <div className="flex items-center gap-2">
//               <span className="text-xs text-gray-500 font-semibold uppercase tracking-wide">
//                 Today
//               </span>
//               <span className="text-sm font-semibold text-gray-800">
//                 {new Date().toLocaleDateString("en-US", {
//                   month: "short",
//                   day: "numeric",
//                   year: "numeric",
//                 })}
//               </span>
//               <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Charts Row */}
//       <div className="grid grid-cols-3 gap-6 mb-6">
//         <PieChart data={chartData.invoices} title="Invoices" />
//         <PieChart data={chartData.bankStatements} title="Bank Statements" />
//         <BarChart data={chartData.posting} title="Posting" />
//       </div>

//       {/* Upload Cards */}
//       <div className="grid grid-cols-3 gap-6">
//         <UploadCard
//           title="Upload Documents"
//           description="Upload your files here"
//           icon={DocumentIcon}
//           onFileUpload={uploadBills}
//           acceptedTypes=".pdf,.doc,.docx,.jpg,.png"
//           multiple={true}
//         />
//         <UploadCard
//           title="Bank Statements"
//           description="Keep a record of all the statements"
//           icon={FileText}
//           onFileUpload={uploadStatements}
//           acceptedTypes=".pdf,.doc,.docx,.jpg,.png"
//           multiple={true}
//         />
//         <UploadCard
//           title="Financials"
//           description="Keep a track of all your progress and documents"
//           icon={BarChart3}
//         />
//       </div>

//       {/* Document Verification Modal */}
//       <DocumentVerificationModal
//         isOpen={isVerificationModalOpen}
//         onClose={handleVerificationCancel}
//         documentData={currentDocumentForVerification}
//         onConfirm={handleVerificationConfirm}
//       />
//     </div>
//   );
// }

// import React, { useState } from "react";
// import {
//   Search,
//   Upload,
//   FileText,
//   BarChart3,
//   ChevronLeft,
//   ChevronRight,
//   Eye,
//   Download,
//   MonitorIcon,
//   IndianRupee,
//   IndianRupeeIcon,
//   ReceiptIndianRupeeIcon,
// } from "lucide-react";
// import UploadCard from "./UploadCard";
// import DocumentVerificationModal from "./DocumentVerificationModal"; // Import the new modal
// import { DocumentIcon } from "@heroicons/react/24/outline";
// import { useInvoiceStore } from "../../store/invoiceStore";

// export default function ClientDashboard() {
//   const [activeTab, setActiveTab] = useState("All (40)");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);

//   // Modal state
//   const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);
//   const [currentDocumentForVerification, setCurrentDocumentForVerification] = useState(null);
//   const [pendingApiResults, setPendingApiResults] = useState(null);

//   // Use Zustand store
//   const {
//     processedDocuments,
//     processingStats,
//     processUploadResults,
//     addProcessedDocuments,
//     setProcessingStats,
//   } = useInvoiceStore();

//   const tabs = [
//     { name: "All (40)", count: 40, active: true },
//     { name: "Ready for Posting (29)", count: 29, active: false },
//     { name: "Posted (11)", count: 11, active: false },
//     { name: "Discarded (0)", count: 0, active: false },
//   ];

//   const invoiceData = [
//     {
//       id: 1,
//       uploadTime: "31/08/2023 6:...",
//       docId: "24050",
//       fileName: "CCF07182021_0002-0121",
//       status: "Ready for Posting",
//       type: "",
//       partyName: "",
//       postedBy: "",
//       fileSize: "575.00KB",
//       postedTime: "",
//     },
//     {
//       id: 2,
//       uploadTime: "31/08/2023 6:...",
//       docId: "24051",
//       fileName: "CCF07182021_0003-0121",
//       status: "Ready for Posting",
//       type: "",
//       partyName: "",
//       postedBy: "",
//       fileSize: "496.00KB",
//       postedTime: "",
//     },
//   ];

//   // Update chartData to use processing stats from store
//   const chartData = {
//     invoices: {
//       submitted: processingStats?.total || 0,
//       ready: processingStats?.successful || 29,
//       posted: 11,
//       exception: processingStats?.failed || 0,
//     },
//     bankStatements: {
//       submitted: 0,
//       verified: 0,
//       exceptions: 0,
//       processed: 0,
//       posted: 0,
//     },
//     posting: {
//       sales: 3,
//       purchases: 6,
//       expenses: 2,
//       other: 6,
//     },
//   };

//   // Modal handlers - UPDATED VERSION
//   const handleDocumentVerification = (apiResults, files) => {
//     console.log("API Results received:", apiResults); // Debug log

//     // Store the API results and open modal for first document
//     setPendingApiResults({ apiResults, files });

//     // Check if we have segregated_results
//     if (!apiResults.segregated_results || Object.keys(apiResults.segregated_results).length === 0) {
//       console.warn("No segregated_results found in API response");
//       // Fallback: process results directly without verification
//       processUploadResults(apiResults);
//       return;
//     }

//     // Get first document to verify
//     const docTypes = Object.keys(apiResults.segregated_results);
//     const firstDocType = docTypes[0];
//     const firstDocArray = apiResults.segregated_results[firstDocType];

//     if (!firstDocArray || firstDocArray.length === 0) {
//       console.warn("No documents found in first document type");
//       processUploadResults(apiResults);
//       return;
//     }

//     const firstDoc = firstDocArray[0];
//     const firstFile = files; // Assuming files array corresponds to documents

//     console.log("Opening modal for document:", firstDoc); // Debug log

//     setCurrentDocumentForVerification({
//       ...firstDoc,
//       file: firstFile,
//       documentIndex: 0,
//       documentType: firstDocType,
//       totalDocuments: Object.values(apiResults.segregated_results).flat().length
//     });

//     setIsVerificationModalOpen(true);
//   };

//   const handleVerificationConfirm = (verifiedDocument) => {
//     console.log("Confirming document:", verifiedDocument); // Debug log

//     // Update the document in pending results
//     const { apiResults, files } = pendingApiResults;
//     const { documentType, documentIndex } = currentDocumentForVerification;

//     // Update the document with verified data
//     if (apiResults.segregated_results[documentType] && apiResults.segregated_results[documentType][documentIndex]) {
//       apiResults.segregated_results[documentType][documentIndex] = {
//         ...verifiedDocument,
//         file: undefined // Remove file reference for storage
//       };
//     }

//     // Check if there are more documents to verify
//     const allDocs = Object.values(apiResults.segregated_results).flat();
//     const nextIndex = currentDocumentForVerification.documentIndex + 1;

//     if (nextIndex < allDocs.length) {
//       // Find next document
//       let currentCount = 0;
//       let nextDoc = null;
//       let nextDocType = null;
//       let nextDocIndex = 0;

//       for (const [docType, docs] of Object.entries(apiResults.segregated_results)) {
//         for (let i = 0; i < docs.length; i++) {
//           if (currentCount === nextIndex) {
//             nextDoc = docs[i];
//             nextDocType = docType;
//             nextDocIndex = i;
//             break;
//           }
//           currentCount++;
//         }
//         if (nextDoc) break;
//       }

//       if (nextDoc) {
//         console.log("Moving to next document:", nextDoc); // Debug log
//         setCurrentDocumentForVerification({
//           ...nextDoc,
//           file: files[nextIndex] || files[0], // Fallback to first file if index mismatch
//           documentIndex: nextIndex,
//           documentType: nextDocType,
//           totalDocuments: allDocs.length
//         });
//       } else {
//         // No more documents, finish processing
//         console.log("All documents verified, processing results"); // Debug log
//         processUploadResults(apiResults);
//         setIsVerificationModalOpen(false);
//         setCurrentDocumentForVerification(null);
//         setPendingApiResults(null);
//       }
//     } else {
//       // All documents verified, process and store
//       console.log("All documents verified, processing results"); // Debug log
//       processUploadResults(apiResults);
//       setIsVerificationModalOpen(false);
//       setCurrentDocumentForVerification(null);
//       setPendingApiResults(null);
//     }
//   };

//   const handleVerificationCancel = () => {
//     console.log("Verification cancelled"); // Debug log
//     setIsVerificationModalOpen(false);
//     setCurrentDocumentForVerification(null);
//     setPendingApiResults(null);
//   };

//   const PieChart = ({ data, title }) => (
//     <div className="bg-white rounded-lg p-6 shadow-sm border">
//       <h3 className="text-gray-700 font-medium mb-4">{title}</h3>
//       <div className="flex items-center justify-center">
//         <div className="relative w-32 h-32">
//           <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
//             <circle
//               cx="18"
//               cy="18"
//               r="16"
//               fill="none"
//               stroke="#e5e7eb"
//               strokeWidth="3"
//             />
//             <circle
//               cx="18"
//               cy="18"
//               r="16"
//               fill="none"
//               stroke="#3b82f6"
//               strokeWidth="3"
//               strokeDasharray={`${
//                 (data.ready / (data.ready + data.posted + data.exception)) * 100
//               } 100`}
//               strokeLinecap="round"
//             />
//           </svg>
//           <div className="absolute inset-0 flex items-center justify-center">
//             <span className="text-xl font-semibold text-gray-700">
//               {data.ready + data.posted || 5}
//             </span>
//           </div>
//         </div>
//       </div>
//       <div className="mt-4 space-y-2">
//         <div className="flex items-center justify-between text-sm">
//           <div className="flex items-center">
//             <div className="w-3 h-3 bg-yellow-400 rounded-full mr-2"></div>
//             <span>Submitted For Processing</span>
//           </div>
//           <span>{data.submitted}</span>
//         </div>
//         <div className="flex items-center justify-between text-sm">
//           <div className="flex items-center">
//             <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
//             <span>Ready for posting</span>
//           </div>
//           <span>{data.ready}</span>
//         </div>
//         <div className="flex items-center justify-between text-sm">
//           <div className="flex items-center">
//             <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
//             <span>Posted</span>
//           </div>
//           <span>{data.posted}</span>
//         </div>
//         <div className="flex items-center justify-between text-sm">
//           <div className="flex items-center">
//             <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
//             <span>Exception</span>
//           </div>
//           <span>{data.exception}</span>
//         </div>
//       </div>
//     </div>
//   );

//   const BarChart = ({ data, title }) => (
//     <div className="bg-white rounded-lg p-6 shadow-sm border">
//       <h3 className="text-gray-700 font-medium mb-4">{title}</h3>
//       <div className="space-y-3">
//         <div className="flex items-center justify-between">
//           <span className="text-sm text-gray-600">Sales</span>
//           <div className="flex items-center flex-1 mx-4">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div
//                 className="bg-green-500 h-2 rounded-full"
//                 style={{ width: `${(data.sales / 17) * 100}%` }}
//               ></div>
//             </div>
//           </div>
//           <span className="text-sm font-medium">{data.sales}</span>
//         </div>
//         <div className="flex items-center justify-between">
//           <span className="text-sm text-gray-600">Purchases</span>
//           <div className="flex items-center flex-1 mx-4">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div
//                 className="bg-orange-500 h-2 rounded-full"
//                 style={{ width: `${(data.purchases / 17) * 100}%` }}
//               ></div>
//             </div>
//           </div>
//           <span className="text-sm font-medium">{data.purchases}</span>
//         </div>
//         <div className="flex items-center justify-between">
//           <span className="text-sm text-gray-600">Expenses</span>
//           <div className="flex items-center flex-1 mx-4">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div
//                 className="bg-red-500 h-2 rounded-full"
//                 style={{ width: `${(data.expenses / 17) * 100}%` }}
//               ></div>
//             </div>
//           </div>
//           <span className="text-sm font-medium">{data.expenses}</span>
//         </div>
//         <div className="flex items-center justify-between">
//           <span className="text-sm text-gray-600">Other</span>
//           <div className="flex items-center flex-1 mx-4">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div
//                 className="bg-gray-500 h-2 rounded-full"
//                 style={{ width: `${(data.other / 17) * 100}%` }}
//               ></div>
//             </div>
//           </div>
//           <span className="text-sm font-medium">{data.other}</span>
//         </div>
//       </div>
//     </div>
//   );

//   // Updated upload functions with better error handling
//   const uploadBills = async (files) => {
//     try {
//       const formData = new FormData();

//       files.forEach((file) => {
//         formData.append("files", file);
//       });

//       console.log("Uploading files:", files); // Debug log

//       const response = await fetch("http://localhost:8000/analyze-finance", {
//         method: "POST",
//         body: formData,
//       });

//       if (!response.ok) {
//         throw new Error(`Upload failed: ${response.statusText}`);
//       }

//       const res = await response.json();
//       console.log("API Response:", res); // Debug log

//       // Instead of directly processing, open verification modal
//       handleDocumentVerification(res, files);

//       return res;
//     } catch (error) {
//       console.error("Upload error:", error);
//       throw error;
//     }
//   };

//   const uploadStatements = async (files) => {
//     try {
//       const formData = new FormData();

//       files.forEach((file) => {
//         formData.append("files", file);
//       });

//       console.log("Uploading statement files:", files); // Debug log

//       const response = await fetch("http://localhost:8000/analyze-finance", {
//         method: "POST",
//         body: formData,
//       });

//       if (!response.ok) {
//         throw new Error(`Upload failed: ${response.statusText}`);
//       }

//       const res = await response.json();
//       console.log("Statement API Response:", res); // Debug log

//       // Instead of directly processing, open verification modal
//       handleDocumentVerification(res, files);

//       return res;
//     } catch (error) {
//       console.error("Statement upload error:", error);
//       throw error;
//     }
//   };

//   // Combine processed documents from store with original data for display
//   const allDocuments = [...processedDocuments, ...invoiceData];

//   return (
//     <div className="bg-gray-50 min-h-screen p-4">
//       {/* Header */}
//       <div className="flex items-center justify-between mb-6">
//         <h1 className="text-2xl font-semibold text-blue-600 border-blue-600 pb-1">
//           Client Dashboard
//         </h1>
//         <div className="flex items-center space-x-6 bg-gray-50 p-3 rounded-md shadow-sm max-w-xs">
//           <span className="text-sm font-semibold text-gray-700 truncate">
//             SHravan Finance
//           </span>
//           <div className="flex items-center space-x-1 bg-white px-3 py-1 rounded-full shadow-inner">
//             <ReceiptIndianRupeeIcon className="w-5 h-5 text-green-600" />
//             <span className="text-sm font-medium text-green-700">INR</span>
//           </div>
//         </div>
//         <div className="bg-white border border-purple-200 rounded-lg px-4 py-2 shadow-sm">
//           <div className="flex items-center space-x-2">
//             <div className="flex items-center gap-2">
//               <span className="text-xs text-gray-500 font-semibold uppercase tracking-wide">
//                 Today
//               </span>
//               <span className="text-sm font-semibold text-gray-800">
//                 {new Date().toLocaleDateString("en-US", {
//                   month: "short",
//                   day: "numeric",
//                   year: "numeric",
//                 })}
//               </span>
//               <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Charts Row */}
//       <div className="grid grid-cols-3 gap-6 mb-6">
//         <PieChart data={chartData.invoices} title="Invoices" />
//         <PieChart data={chartData.bankStatements} title="Bank Statements" />
//         <BarChart data={chartData.posting} title="Posting" />
//       </div>

//       {/* Upload Cards */}
//       <div className="grid grid-cols-3 gap-6">
//         <UploadCard
//           title="Upload Documents"
//           description="Upload your files here"
//           icon={DocumentIcon}
//           onFileUpload={uploadBills}
//           acceptedTypes=".pdf,.doc,.docx,.jpg,.png"
//           multiple={true}
//         />
//         <UploadCard
//           title="Bank Statements"
//           description="Keep a record of all the statements"
//           icon={FileText}
//           onFileUpload={uploadStatements}
//           acceptedTypes=".pdf,.doc,.docx,.jpg,.png"
//           multiple={true}
//         />
//         <UploadCard
//           title="Financials"
//           description="Keep a track of all your progress and documents"
//           icon={BarChart3}
//         />
//       </div>

//       {/* Document Verification Modal */}
//       <DocumentVerificationModal
//         isOpen={isVerificationModalOpen}
//         onClose={handleVerificationCancel}
//         documentData={currentDocumentForVerification}
//         onConfirm={handleVerificationConfirm}
//       />

//       {/* Debug Info - Remove this in production */}
//       <div className="fixed bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg border text-xs max-w-sm">
//         <h4 className="font-bold mb-2">Debug Info:</h4>
//         <p>Modal Open: {isVerificationModalOpen.toString()}</p>
//         <p>Current Doc: {currentDocumentForVerification ? 'Present' : 'Null'}</p>
//         <p>Pending Results: {pendingApiResults ? 'Present' : 'Null'}</p>
//         {currentDocumentForVerification && (
//           <div className="mt-2">
//             <p>Filename: {currentDocumentForVerification.filename}</p>
//             <p>Type: {currentDocumentForVerification.document_type}</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import {
  Search,
  Upload,
  FileText,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Eye,
  Download,
  MonitorIcon,
  IndianRupee,
  IndianRupeeIcon,
  ReceiptIndianRupeeIcon,
} from "lucide-react";
import UploadCard from "../components/UploadCard";
import DocumentVerificationModal from "../components/DocumentVerificationModal";
import { DocumentIcon } from "@heroicons/react/24/outline";
import { useInvoiceStore } from "../store/slices/invoiceStore";

export default function ClientDashboard() {
  const [activeTab, setActiveTab] = useState("All (40)");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Modal state
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);
  const [currentDocumentForVerification, setCurrentDocumentForVerification] =
    useState(null);
  const [pendingApiResults, setPendingApiResults] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Use Zustand store
  const {
    processedDocuments,
    processingStats,
    processUploadResults,
    addProcessedDocuments,
    setProcessingStats,
  } = useInvoiceStore();

  const tabs = [
    { name: "All (40)", count: 40, active: true },
    { name: "Ready for Posting (29)", count: 29, active: false },
    { name: "Posted (11)", count: 11, active: false },
    { name: "Discarded (0)", count: 0, active: false },
  ];

  const invoiceData = [
    {
      id: 1,
      uploadTime: "31/08/2023 6:...",
      docId: "24050",
      fileName: "CCF07182021_0002-0121",
      status: "Ready for Posting",
      type: "",
      partyName: "",
      postedBy: "",
      fileSize: "575.00KB",
      postedTime: "",
    },
    {
      id: 2,
      uploadTime: "31/08/2023 6:...",
      docId: "24051",
      fileName: "CCF07182021_0003-0121",
      status: "Ready for Posting",
      type: "",
      partyName: "",
      postedBy: "",
      fileSize: "496.00KB",
      postedTime: "",
    },
  ];

  // Update chartData to use processing stats from store
  const chartData = {
    invoices: {
      submitted: processingStats?.total || 0,
      ready: processingStats?.successful || 29,
      posted: 11,
      exception: processingStats?.failed || 0,
    },
    bankStatements: {
      submitted: 0,
      verified: 0,
      exceptions: 0,
      processed: 0,
      posted: 0,
    },
    posting: {
      sales: 3,
      purchases: 6,
      expenses: 2,
      other: 6,
    },
  };

  // Modal handlers with improved flow
  const handleDocumentVerification = (apiResults, files) => {
    console.log("API Results received:", apiResults);
    console.log("Files received:", files);

    setPendingApiResults({ apiResults, files });

    if (
      !apiResults.segregated_results ||
      Object.keys(apiResults.segregated_results).length === 0
    ) {
      console.warn("No segregated_results found in API response");
      processUploadResults(apiResults);
      return;
    }

    const docTypes = Object.keys(apiResults.segregated_results);
    const firstDocType = docTypes[0];
    const firstDocArray = apiResults.segregated_results[firstDocType];

    if (!firstDocArray || firstDocArray.length === 0) {
      console.warn("No documents found in first document type");
      processUploadResults(apiResults);
      return;
    }

    const firstDoc = firstDocArray[0];

    // Validate and get the corresponding file
    let validFile = null;
    if (files && files.length > 0) {
      // Try to match file by filename or use first file
      validFile =
        files.find(
          (file) =>
            file.name === firstDoc.filename ||
            file.name.includes(firstDoc.filename?.split(".")[0]),
        ) || files;

      if (validFile instanceof File) {
        console.log("Valid file found:", validFile.name, validFile.type);
      } else {
        console.warn("File is not a valid File object:", validFile);
        validFile = null;
      }
    }

    console.log("Opening modal for document:", firstDoc);

    setCurrentDocumentForVerification({
      ...firstDoc,
      file: validFile,
      documentIndex: 0,
      documentType: firstDocType,
      totalDocuments: Object.values(apiResults.segregated_results).flat()
        .length,
    });

    setIsVerificationModalOpen(true);
  };

  const handleVerificationConfirm = async (verifiedDocument) => {
    console.log("Confirming document:", verifiedDocument);
    setIsProcessing(true);

    try {
      const { apiResults, files } = pendingApiResults;
      const { documentType, documentIndex } = currentDocumentForVerification;

      // Update the document with verified data
      if (
        apiResults.segregated_results[documentType] &&
        apiResults.segregated_results[documentType][documentIndex]
      ) {
        apiResults.segregated_results[documentType][documentIndex] = {
          ...verifiedDocument,
          file: undefined, // Remove file reference for storage
        };
      }

      // Check if there are more documents to verify
      const allDocs = Object.values(apiResults.segregated_results).flat();
      const nextIndex = currentDocumentForVerification.documentIndex + 1;

      if (nextIndex < allDocs.length) {
        // Find next document
        let currentCount = 0;
        let nextDoc = null;
        let nextDocType = null;
        let nextDocIndex = 0;

        for (const [docType, docs] of Object.entries(
          apiResults.segregated_results,
        )) {
          for (let i = 0; i < docs.length; i++) {
            if (currentCount === nextIndex) {
              nextDoc = docs[i];
              nextDocType = docType;
              nextDocIndex = i;
              break;
            }
            currentCount++;
          }
          if (nextDoc) break;
        }

        if (nextDoc) {
          console.log("Moving to next document:", nextDoc);

          // Find corresponding file
          let validFile = null;
          if (files && files.length > nextIndex) {
            validFile = files[nextIndex];
          } else if (files && files.length > 0) {
            validFile =
              files.find(
                (file) =>
                  file.name === nextDoc.filename ||
                  file.name.includes(nextDoc.filename?.split(".")[0]),
              ) || files;
          }

          setCurrentDocumentForVerification({
            ...nextDoc,
            file: validFile instanceof File ? validFile : null,
            documentIndex: nextIndex,
            documentType: nextDocType,
            totalDocuments: allDocs.length,
          });
        } else {
          // No more documents, finish processing
          console.log("All documents verified, processing results");
          await processUploadResults(apiResults);
          setIsVerificationModalOpen(false);
          setCurrentDocumentForVerification(null);
          setPendingApiResults(null);
        }
      } else {
        // All documents verified, process and store
        console.log("All documents verified, processing results");
        await processUploadResults(apiResults);
        setIsVerificationModalOpen(false);
        setCurrentDocumentForVerification(null);
        setPendingApiResults(null);
      }
    } catch (error) {
      console.error("Error processing verification:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleVerificationCancel = () => {
    console.log("Verification cancelled");
    setIsVerificationModalOpen(false);
    setCurrentDocumentForVerification(null);
    setPendingApiResults(null);
    setIsProcessing(false);
  };

  const PieChart = ({ data, title }) => (
    <div className="bg-white rounded-lg p-6 shadow-sm border">
      <h3 className="text-gray-700 font-medium mb-4">{title}</h3>
      <div className="flex items-center justify-center">
        <div className="relative w-32 h-32">
          <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
            <circle
              cx="18"
              cy="18"
              r="16"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="3"
            />
            <circle
              cx="18"
              cy="18"
              r="16"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="3"
              strokeDasharray={`${
                (data.ready / (data.ready + data.posted + data.exception)) * 100
              } 100`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-semibold text-gray-700">
              {data.ready + data.posted || 5}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-yellow-400 rounded-full mr-2"></div>
            <span>Submitted For Processing</span>
          </div>
          <span>{data.submitted}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
            <span>Ready for posting</span>
          </div>
          <span>{data.ready}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            <span>Posted</span>
          </div>
          <span>{data.posted}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
            <span>Exception</span>
          </div>
          <span>{data.exception}</span>
        </div>
      </div>
    </div>
  );

  const BarChart = ({ data, title }) => (
    <div className="bg-white rounded-lg p-6 shadow-sm border">
      <h3 className="text-gray-700 font-medium mb-4">{title}</h3>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Sales</span>
          <div className="flex items-center flex-1 mx-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full"
                style={{ width: `${(data.sales / 17) * 100}%` }}
              ></div>
            </div>
          </div>
          <span className="text-sm font-medium">{data.sales}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Purchases</span>
          <div className="flex items-center flex-1 mx-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-orange-500 h-2 rounded-full"
                style={{ width: `${(data.purchases / 17) * 100}%` }}
              ></div>
            </div>
          </div>
          <span className="text-sm font-medium">{data.purchases}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Expenses</span>
          <div className="flex items-center flex-1 mx-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-red-500 h-2 rounded-full"
                style={{ width: `${(data.expenses / 17) * 100}%` }}
              ></div>
            </div>
          </div>
          <span className="text-sm font-medium">{data.expenses}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Other</span>
          <div className="flex items-center flex-1 mx-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gray-500 h-2 rounded-full"
                style={{ width: `${(data.other / 17) * 100}%` }}
              ></div>
            </div>
          </div>
          <span className="text-sm font-medium">{data.other}</span>
        </div>
      </div>
    </div>
  );

  // Upload functions with better error handling
  const uploadBills = async (files) => {
    try {
      const formData = new FormData();
      files.forEach((file) => {
        formData.append("files", file);
      });

      console.log("Uploading files:", files);

      const response = await fetch("http://localhost:8000/analyze-finance", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`);
      }

      const res = await response.json();
      console.log("API Response:", res);

      handleDocumentVerification(res, files);
      return res;
    } catch (error) {
      console.error("Upload error:", error);
      throw error;
    }
  };

  const uploadStatements = async (files) => {
    try {
      const formData = new FormData();
      files.forEach((file) => {
        formData.append("files", file);
      });

      console.log("Uploading statement files:", files);

      const response = await fetch("http://localhost:8000/analyze-finance", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`);
      }

      const res = await response.json();
      console.log("Statement API Response:", res);

      handleDocumentVerification(res, files);
      return res;
    } catch (error) {
      console.error("Statement upload error:", error);
      throw error;
    }
  };

  const allDocuments = [...processedDocuments, ...invoiceData];

  return (
    <div className="bg-gray-50 min-h-screen p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-blue-600 border-blue-600 pb-1">
          Client Dashboard
        </h1>
        <div className="flex items-center space-x-6 bg-gray-50 p-3 rounded-md shadow-sm max-w-xs">
          <span className="text-sm font-semibold text-gray-700 truncate">
            SHravan Finance
          </span>
          <div className="flex items-center space-x-1 bg-white px-3 py-1 rounded-full shadow-inner">
            <ReceiptIndianRupeeIcon className="w-5 h-5 text-green-600" />
            <span className="text-sm font-medium text-green-700">INR</span>
          </div>
        </div>
        <div className="bg-white border border-purple-200 rounded-lg px-4 py-2 shadow-sm">
          <div className="flex items-center space-x-2">
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500 font-semibold uppercase tracking-wide">
                Today
              </span>
              <span className="text-sm font-semibold text-gray-800">
                {new Date().toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Processing Overlay */}
      {isProcessing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40">
          <div className="bg-white rounded-lg p-6 shadow-xl">
            <div className="flex items-center space-x-3">
              <div className="animate-spin h-6 w-6 border-2 border-blue-600 border-t-transparent rounded-full"></div>
              <span className="text-gray-700">Processing document...</span>
            </div>
          </div>
        </div>
      )}

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <PieChart data={chartData.invoices} title="Invoices" />
        <PieChart data={chartData.bankStatements} title="Bank Statements" />
        <BarChart data={chartData.posting} title="Posting" />
      </div>

      {/* Upload Cards */}
      <div className="grid grid-cols-3 gap-6">
        <UploadCard
          title="Upload Documents"
          description="Upload your files here"
          icon={DocumentIcon}
          onFileUpload={uploadBills}
          acceptedTypes=".pdf,.doc,.docx,.jpg,.png"
          multiple={true}
        />
        <UploadCard
          title="Bank Statements"
          description="Keep a record of all the statements"
          icon={FileText}
          onFileUpload={uploadStatements}
          acceptedTypes=".pdf,.doc,.docx,.jpg,.png"
          multiple={true}
        />
        <UploadCard
          title="Financials"
          description="Keep a track of all your progress and documents"
          icon={BarChart3}
        />
      </div>

      {/* Document Verification Modal */}
      <DocumentVerificationModal
        isOpen={isVerificationModalOpen}
        onClose={handleVerificationCancel}
        documentData={currentDocumentForVerification}
        onConfirm={handleVerificationConfirm}
      />

      {/* Debug Info Panel - Remove in production */}
      <div className="fixed bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg border text-xs max-w-sm z-30">
        <h4 className="font-bold mb-2">Debug Info:</h4>
        <p>Modal Open: {isVerificationModalOpen.toString()}</p>
        <p>
          Current Doc: {currentDocumentForVerification ? "Present" : "Null"}
        </p>
        <p>Pending Results: {pendingApiResults ? "Present" : "Null"}</p>
        <p>Processing: {isProcessing.toString()}</p>
        {currentDocumentForVerification && (
          <div className="mt-2">
            <p>Filename: {currentDocumentForVerification.filename}</p>
            <p>Type: {currentDocumentForVerification.document_type}</p>
            <p>
              Index: {currentDocumentForVerification.documentIndex + 1}/
              {currentDocumentForVerification.totalDocuments}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
