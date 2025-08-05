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
import { Mode } from "@google/genai";
import UploadCard from "./UploadCard";
import { DocumentIcon } from "@heroicons/react/24/outline";

export default function ClientDashboard() {
  const [activeTab, setActiveTab] = useState("All (40)");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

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

  const chartData = {
    invoices: {
      submitted: 0,
      ready: 29,
      posted: 11,
      exception: 0,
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

  const uploadBills = async (files) => {
    const formData = new FormData();

    // Change this - append all files with the same key name "files"
    files.forEach((file) => {
      formData.append("files", file); // Use "files" instead of "file0", "file1"
    });

    const response = await fetch("http://localhost:8000/uploadbills", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`);
    }

    return await response.json();
  };

  const uploadStatements = async (files) => {
    const formData = new FormData();

    // Change this - append all files with the same key name "files"
    files.forEach((file) => {
      formData.append("files", file); // Use "files" instead of "file0", "file1"
    });

    const response = await fetch("http://localhost:8000/uploadstatements", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`);
    }

    return await response.json();
  };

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
        {/* <div className="text-sm font-bold mr-7 px-3 py-1 rounded-full bg-purple-600 border text-white">
          {new Date().toLocaleDateString()}
        </div> */}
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

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <PieChart data={chartData.invoices} title="Invoices" />
        <PieChart data={chartData.bankStatements} title="Bank Statements" />
        <BarChart data={chartData.posting} title="Posting" />
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border mb-6">
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex space-x-1">
            {tabs.map((tab, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(tab.name)}
                className={`px-4 py-2 text-sm font-medium rounded ${
                  activeTab === tab.name
                    ? "bg-blue-500 text-white"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button className="bg-green-500 text-white p-2 rounded-md hover:bg-green-600">
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  <input type="checkbox" className="rounded" />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  S.#
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Upload Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Doc ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  File Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Party Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Posted By
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  File Size
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Posted Time
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {invoiceData.map((invoice) => (
                <tr key={invoice.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <input type="checkbox" className="rounded" />
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {invoice.id}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {invoice.uploadTime}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {invoice.docId}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {invoice.fileName}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                      {invoice.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {invoice.type}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {invoice.partyName}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {invoice.postedBy}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {invoice.fileSize}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {invoice.postedTime}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-3 bg-gray-50 border-t">
          <div className="text-sm text-gray-700">1 to 2 of 40</div>
          <div className="flex items-center space-x-2">
            <button className="p-1 rounded hover:bg-gray-200">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm">Page 1 of 20</span>
            <button className="p-1 rounded hover:bg-gray-200">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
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
    </div>
  );
}
