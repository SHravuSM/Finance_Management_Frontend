
import React, { useState, useEffect } from "react";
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
  RefreshCw,
  AlertCircle,
  CheckCircle,
  Clock,
} from "lucide-react";
import UploadCard from "./UploadCard";
import { DocumentIcon } from "@heroicons/react/24/outline";

export default function ClientDashboard() {
  const [activeTab, setActiveTab] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [documents, setDocuments] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(false);
  const [totalDocuments, setTotalDocuments] = useState(0);
  const itemsPerPage = 10;

  // Fetch documents from backend
  const fetchDocuments = async (limit = 100, offset = 0) => {
    try {
      setLoading(true);
      const response = await fetch(
        `http://localhost:8000/documents?limit=${limit}&offset=${offset}`
      );
      
      if (!response.ok) {
        throw new Error(`Failed to fetch documents: ${response.statusText}`);
      }
      
      const data = await response.json();
      setDocuments(data.documents);
      setTotalDocuments(data.total);
    } catch (error) {
      console.error("Error fetching documents:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch dashboard statistics
  const fetchStats = async () => {
    try {
      const response = await fetch("http://localhost:8000/dashboard/stats");
      
      if (!response.ok) {
        throw new Error(`Failed to fetch stats: ${response.statusText}`);
      }
      
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  // Load initial data
  useEffect(() => {
    fetchDocuments();
    fetchStats();
  }, []);

  // Generate tabs based on document types and processing status
  const generateTabs = () => {
    const docsByType = stats.documents_by_type || {};
    const statusCounts = stats.processing_status || {};
    
    return [
      { name: "All", count: totalDocuments },
      { name: "Tax Invoices", count: docsByType.tax_invoice || 0 },
      { name: "Account Statements", count: docsByType.account_statement || 0 },
      { name: "Receipts", count: docsByType.receipt || 0 },
      { name: "Purchase Orders", count: docsByType.purchase_order || 0 },
      { name: "Success", count: statusCounts.success || 0 },
      { name: "Failed", count: statusCounts.failed || 0 },
      { name: "Partial", count: statusCounts.partial || 0 },
    ];
  };

  const tabs = generateTabs();

  // Filter documents based on active tab and search
  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.filename.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.document_type.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === "All") return matchesSearch;
    
    const tabFilters = {
      "Tax Invoices": doc.document_type === "tax_invoice",
      "Account Statements": doc.document_type === "account_statement", 
      "Receipts": doc.document_type === "receipt",
      "Purchase Orders": doc.document_type === "purchase_order",
      "Success": doc.processing_status === "success",
      "Failed": doc.processing_status === "failed",
      "Partial": doc.processing_status === "partial",
    };
    
    return matchesSearch && (tabFilters[activeTab] || false);
  });

  // Pagination
  const totalPages = Math.ceil(filteredDocuments.length / itemsPerPage);
  const paginatedDocuments = filteredDocuments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Chart components
  const PieChart = ({ data, title, type = "status" }) => {
    let chartData = {};
    
    if (type === "status") {
      chartData = {
        success: data.success || 0,
        failed: data.failed || 0,
        partial: data.partial || 0,
      };
    } else if (type === "types") {
      chartData = data;
    }
    
    const total = Object.values(chartData).reduce((sum, val) => sum + val, 0);
    
    return (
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
                strokeDasharray={`${total > 0 ? ((chartData.success || 0) / total) * 100 : 0} 100`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xl font-semibold text-gray-700">
                {total}
              </span>
            </div>
          </div>
        </div>
        <div className="mt-4 space-y-2">
          {Object.entries(chartData).map(([key, value], index) => (
            <div key={key} className="flex items-center justify-between text-sm">
              <div className="flex items-center">
                <div className={`w-3 h-3 rounded-full mr-2 ${
                  index === 0 ? 'bg-green-500' : 
                  index === 1 ? 'bg-red-500' : 
                  'bg-yellow-500'
                }`}></div>
                <span className="capitalize">{key.replace('_', ' ')}</span>
              </div>
              <span>{value}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const BarChart = ({ data, title }) => {
    const docTypes = stats.documents_by_type || {};
    const total = Object.values(docTypes).reduce((sum, val) => sum + val, 0);
    
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <h3 className="text-gray-700 font-medium mb-4">{title}</h3>
        <div className="space-y-3">
          {Object.entries(docTypes).map(([type, count]) => (
            <div key={type} className="flex items-center justify-between">
              <span className="text-sm text-gray-600 capitalize">
                {type.replace('_', ' ')}
              </span>
              <div className="flex items-center flex-1 mx-4">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: `${total > 0 ? (count / total) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>
              <span className="text-sm font-medium">{count}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Status badge component
  const StatusBadge = ({ status }) => {
    const statusStyles = {
      success: "bg-green-100 text-green-800",
      failed: "bg-red-100 text-red-800", 
      partial: "bg-yellow-100 text-yellow-800",
    };
    
    return (
      <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${statusStyles[status] || 'bg-gray-100 text-gray-800'}`}>
        {status === 'success' && <CheckCircle className="w-3 h-3 mr-1" />}
        {status === 'failed' && <AlertCircle className="w-3 h-3 mr-1" />}
        {status === 'partial' && <Clock className="w-3 h-3 mr-1" />}
        {status}
      </span>
    );
  };

  // Upload function for documents
  const uploadDocuments = async (files) => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append("files", file);
    });

    try {
      const response = await fetch("http://localhost:8000/analyze-finance", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`);
      }

      const result = await response.json();
      console.log("Upload results:", result);
      
      // Refresh documents and stats after successful upload
      await fetchDocuments();
      await fetchStats();
      
      return result;
    } catch (error) {
      console.error("Upload error:", error);
      throw error;
    }
  };

  // Export documents to CSV
  const exportDocuments = async () => {
    try {
      const response = await fetch("http://localhost:8000/documents/export/csv");
      
      if (!response.ok) {
        throw new Error(`Export failed: ${response.statusText}`);
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = 'documents_export.csv';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Export error:", error);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-blue-600 border-blue-600 pb-1">
          Document Analyzer Dashboard
        </h1>
        <div className="flex items-center space-x-6 bg-gray-50 p-3 rounded-md shadow-sm max-w-xs">
          <span className="text-sm font-semibold text-gray-700 truncate">
            Gemini AI Finance
          </span>
          <div className="flex items-center space-x-1 bg-white px-3 py-1 rounded-full shadow-inner">
            <ReceiptIndianRupeeIcon className="w-5 h-5 text-green-600" />
            <span className="text-sm font-medium text-green-700">INR</span>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => {
              fetchDocuments();
              fetchStats();
            }}
            className="flex items-center space-x-2 bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>
          <div className="bg-white border border-purple-200 rounded-lg px-4 py-2 shadow-sm">
            <div className="flex items-center space-x-2">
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
        <PieChart 
          data={stats.processing_status || {}} 
          title="Processing Status" 
          type="status"
        />
        <PieChart 
          data={stats.documents_by_type || {}} 
          title="Document Types" 
          type="types"
        />
        <BarChart 
          data={stats.documents_by_type || {}} 
          title="Document Distribution" 
        />
      </div>

      {/* Documents Table */}
      <div className="bg-white rounded-lg shadow-sm border mb-6">
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex space-x-1">
            {tabs.map((tab, index) => (
              <button
                key={index}
                onClick={() => {
                  setActiveTab(tab.name);
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 text-sm font-medium rounded ${
                  activeTab === tab.name
                    ? "bg-blue-500 text-white"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                {tab.name} ({tab.count})
              </button>
            ))}
          </div>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search documents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button 
              onClick={exportDocuments}
              className="bg-green-500 text-white px-3 py-2 rounded-md hover:bg-green-600 flex items-center space-x-1"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  File Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Document Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  File Size
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Processing Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Created At
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan="8" className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center">
                      <RefreshCw className="w-5 h-5 animate-spin mr-2" />
                      Loading documents...
                    </div>
                  </td>
                </tr>
              ) : paginatedDocuments.length === 0 ? (
                <tr>
                  <td colSpan="8" className="px-6 py-4 text-center text-gray-500">
                    No documents found
                  </td>
                </tr>
              ) : (
                paginatedDocuments.map((doc) => (
                  <tr key={doc.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {doc.id}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <div className="flex items-center">
                        <FileText className="w-4 h-4 mr-2 text-blue-500" />
                        {doc.filename}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <span className="capitalize">
                        {doc.document_type.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={doc.processing_status} />
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {(doc.file_size / 1024).toFixed(2)} KB
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {doc.processing_time ? `${doc.processing_time.toFixed(2)}s` : '-'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {new Date(doc.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <button 
                        className="text-blue-500 hover:text-blue-700"
                        onClick={() => window.open(`/documents/${doc.id}`, '_blank')}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-3 bg-gray-50 border-t">
          <div className="text-sm text-gray-700">
            {filteredDocuments.length > 0 
              ? `${(currentPage - 1) * itemsPerPage + 1} to ${Math.min(currentPage * itemsPerPage, filteredDocuments.length)} of ${filteredDocuments.length}`
              : '0 to 0 of 0'
            }
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-1 rounded hover:bg-gray-200 disabled:opacity-50"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm">Page {currentPage} of {totalPages}</span>
            <button 
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-1 rounded hover:bg-gray-200 disabled:opacity-50"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Upload Cards */}
      <div className="grid grid-cols-3 gap-6">
        <UploadCard
          title="Upload Documents"
          description="Upload invoices, receipts, and other business documents"
          icon={DocumentIcon}
          onFileUpload={uploadDocuments}
          acceptedTypes=".pdf,.jpg,.jpeg,.png,.bmp,.gif,.tiff,.webp"
          multiple={true}
        />
        <UploadCard
          title="Bank Statements"
          description="Upload bank statements and financial documents"
          icon={FileText}
          onFileUpload={uploadDocuments}
          acceptedTypes=".pdf,.jpg,.jpeg,.png,.bmp,.gif,.tiff,.webp"
          multiple={true}
        />
        <UploadCard
          title="View Analytics"
          description="Track processing statistics and document insights"
          icon={BarChart3}
          onClick={() => console.log('Analytics clicked')}
        />
      </div>
    </div>
  );
}
