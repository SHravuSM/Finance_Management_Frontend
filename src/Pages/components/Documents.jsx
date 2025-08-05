// import { useState } from "react";
// import {
//   MagnifyingGlassIcon,
//   ArrowDownTrayIcon,
//   EyeIcon,
// } from "@heroicons/react/24/outline";

// const Documents = () => {
//   const [activeTab, setActiveTab] = useState("KYC");
//   const [searchTerm, setSearchTerm] = useState("");

//   const documents = [
//     {
//       id: 1,
//       uploadDate: "2023-08-11",
//       documentType: "Trade License",
//       documentName: "MicrosoftTeams-image (29).png",
//     },
//     {
//       id: 2,
//       uploadDate: "2023-08-11",
//       documentType: "Memorandum Of Association",
//       documentName: "MOA.png",
//     },
//     {
//       id: 3,
//       uploadDate: "2023-08-11",
//       documentType: "Shareholding Certificate",
//       documentName: "shareholding.jpg",
//     },
//     {
//       id: 4,
//       uploadDate: "2023-08-11",
//       documentType: "Establishment Card",
//       documentName: "EstablishmentCard.jpg",
//     },
//   ];

//   const tabs = [
//     "KYC",
//     "Invoices",
//     "Bank Statements",
//     "Others",
//     "Monthly Financial Reports",
//   ];

//   const getDocumentTypeColor = (type) => {
//     const colors = {
//       "Trade License": "bg-blue-100 text-blue-700",
//       "Memorandum Of Association": "bg-purple-100 text-purple-700",
//       "Shareholding Certificate": "bg-green-100 text-green-700",
//       "Establishment Card": "bg-orange-100 text-orange-700",
//     };
//     return colors[type] || "bg-gray-100 text-gray-700";
//   };

//   return (
//     <div className="bg-white min-h-screen">
//       {/* Header */}
//       <div className="bg-white border-b px-6 py-4">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center space-x-2">
//             <h1 className="text-blue-500 font-medium text-lg">Documents</h1>
//           </div>
//         </div>
//       </div>

//       {/* Tabs and Search */}
//       <div className="bg-white px-6">
//         <div className="flex items-center justify-between border-b">
//           <div className="flex space-x-8">
//             {tabs.map((tab) => (
//               <button
//                 key={tab}
//                 onClick={() => setActiveTab(tab)}
//                 className={`pb-3 pt-4 text-sm font-medium border-b-2 transition-colors ${
//                   activeTab === tab
//                     ? "border-blue-500 text-blue-600"
//                     : "border-transparent text-gray-500 hover:text-gray-700"
//                 }`}
//               >
//                 {tab}
//               </button>
//             ))}
//           </div>

//           <div className="flex items-center space-x-2">
//             <div className="relative">
//               <MagnifyingGlassIcon className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//               <input
//                 type="text"
//                 placeholder="Search"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="pl-10 pr-4 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
//               />
//             </div>
//             <button className="bg-green-500 text-white px-4 py-2 rounded text-sm font-medium hover:bg-green-600 transition-colors">
//               Export
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Table */}
//       <div className="px-6 py-4">
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead>
//               <tr className="border-b bg-gray-50">
//                 <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
//                   Sl.#
//                 </th>
//                 <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
//                   Upload Date
//                 </th>
//                 <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
//                   Document Type
//                 </th>
//                 <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
//                   Document Name
//                 </th>
//                 <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
//                   Action
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {documents.map((document) => (
//                 <tr key={document.id} className="border-b hover:bg-gray-50">
//                   <td className="py-3 px-4">
//                     <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
//                       <span className="text-xs">{document.id}</span>
//                     </div>
//                   </td>
//                   <td className="py-3 px-4 text-sm text-gray-900">
//                     {document.uploadDate}
//                   </td>
//                   <td className="py-3 px-4">
//                     <span
//                       className={`px-2 py-1 rounded text-xs font-medium ${getDocumentTypeColor(
//                         document.documentType
//                       )}`}
//                     >
//                       {document.documentType}
//                     </span>
//                   </td>
//                   <td className="py-3 px-4 text-sm text-gray-900">
//                     {document.documentName}
//                   </td>
//                   <td className="py-3 px-4">
//                     <div className="flex items-center space-x-2">
//                       <button
//                         className="p-1 hover:bg-gray-200 rounded"
//                         title="Download"
//                       >
//                         <ArrowDownTrayIcon className="w-4 h-4 text-gray-600" />
//                       </button>
//                       <button
//                         className="p-1 hover:bg-gray-200 rounded"
//                         title="View"
//                       >
//                         <EyeIcon className="w-4 h-4 text-gray-600" />
//                       </button>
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

// export default Documents;

import { useState, useEffect } from "react";
import {
  MagnifyingGlassIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";

const Documents = () => {
  const [activeTab, setActiveTab] = useState("KYC");
  const [searchTerm, setSearchTerm] = useState("");
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deletingFiles, setDeletingFiles] = useState(new Set()); // Track which files are being deleted

  const tabs = [
    "KYC",
    "Invoices", 
    "Bank Statements",
    "Others",
    "Monthly Financial Reports",
  ];

  // Fetch documents on component mount
  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:8000/files");
      
      if (!response.ok) {
        throw new Error(`Failed to fetch documents: ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log("Fetched documents:", data.files); // Debug log
      setDocuments(data.files || []);
      setError(null);
    } catch (err) {
      console.error("Error fetching documents:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (fileId, fileName) => {
    try {
      const response = await fetch(`http://localhost:8000/download/${fileId}`);
      
      if (!response.ok) {
        throw new Error("Download failed");
      }
      
      // Create blob and download
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download error:", error);
      alert("Download failed. Please try again.");
    }
  };

  const handleView = async (fileId) => {
    try {
      const url = `http://localhost:8000/view/${fileId}`;
      window.open(url, '_blank');
    } catch (error) {
      console.error("View error:", error);
      alert("Could not open file. Please try again.");
    }
  };

  const handleDelete = async (fileId) => {
    // Prevent multiple delete requests for the same file
    if (deletingFiles.has(fileId)) {
      console.log("Delete already in progress for file:", fileId);
      return;
    }

    if (!window.confirm("Are you sure you want to delete this file?")) {
      return;
    }

    try {
      // Mark file as being deleted
      setDeletingFiles(prev => new Set([...prev, fileId]));
      
      console.log("Deleting file:", fileId);
      
      const response = await fetch(`http://localhost:8000/files/${fileId}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error(`Delete failed: ${response.statusText}`);
      }
      
      const result = await response.json();
      console.log("Delete result:", result);
      
      // Update state immediately by removing the deleted file
      setDocuments(prevDocuments => {
        const updated = prevDocuments.filter(doc => doc.id !== fileId);
        console.log("Updated documents after delete:", updated);
        return updated;
      });
      
    } catch (error) {
      console.error("Delete error:", error);
      alert(`Delete failed: ${error.message}`);
      
      // Refresh documents to get current state from server
      await fetchDocuments();
    } finally {
      // Remove file from deleting set
      setDeletingFiles(prev => {
        const updated = new Set(prev);
        updated.delete(fileId);
        return updated;
      });
    }
  };

  const handleExport = () => {
    if (documents.length === 0) {
      alert("No documents to export");
      return;
    }

    // Convert documents to CSV and download
    const csvContent = [
      ["ID", "Upload Date", "Document Type", "Document Name", "File Size"],
      ...documents.map(doc => [
        doc.id,
        doc.upload_date,
        doc.document_type,
        doc.original_name,
        `${Math.round(doc.file_size / 1024)} KB`
      ])
    ].map(row => row.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `documents_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  // Filter documents based on search term
  const filteredDocuments = documents.filter(doc =>
    doc.original_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.document_type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getDocumentTypeColor = (type) => {
    const colors = {
      "Trade License": "bg-blue-100 text-blue-700",
      "Memorandum Of Association": "bg-purple-100 text-purple-700",
      "Shareholding Certificate": "bg-green-100 text-green-700",
      "Establishment Card": "bg-orange-100 text-orange-700",
      "Others": "bg-gray-100 text-gray-700",
    };
    return colors[type] || "bg-gray-100 text-gray-700";
  };

  if (loading) {
    return (
      <div className="bg-white min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading documents...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error loading documents: {error}</p>
          <button 
            onClick={fetchDocuments}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-white px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h1 className="text-blue-500 font-medium text-lg">Documents</h1>
            <span className="text-gray-400">({documents.length} files)</span>
          </div>
          <button 
            onClick={fetchDocuments}
            className="text-sm text-blue-500 hover:text-blue-700"
            disabled={loading}
          >
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>
      </div>

      {/* Tabs and Search */}
      <div className="bg-white px-6">
        <div className="flex items-center justify-between">
          <div className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 pt-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <div className="relative">
              <MagnifyingGlassIcon className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search documents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
              />
            </div>
            <button 
              onClick={handleExport}
              className="bg-green-500 text-white px-4 py-2 rounded text-sm font-medium hover:bg-green-600 transition-colors disabled:opacity-50"
              disabled={documents.length === 0}
            >
              Export ({documents.length})
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="px-6 py-4">
        {filteredDocuments.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            {documents.length === 0 ? (
              <div>
                <p className="text-lg mb-2">No documents uploaded yet.</p>
                <p className="text-sm">Upload some files to see them here.</p>
              </div>
            ) : (
              <p>No documents match your search term "{searchTerm}".</p>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                    Sl.#
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                    Upload Date
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                    Document Type
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                    Document Name
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                    File Size
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredDocuments.map((document, index) => (
                  <tr 
                    key={document.id} 
                    className={`border-b hover:bg-gray-50 ${
                      deletingFiles.has(document.id) ? 'opacity-50' : ''
                    }`}
                  >
                    <td className="py-3 px-4">
                      <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                        <span className="text-xs">{index + 1}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-900">
                      {document.upload_date}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${getDocumentTypeColor(
                          document.document_type
                        )}`}
                      >
                        {document.document_type}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-900">
                      {document.original_name}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-500">
                      {Math.round(document.file_size / 1024)} KB
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleDownload(document.id, document.original_name)}
                          className="p-1 hover:bg-gray-200 rounded transition-colors"
                          title="Download"
                          disabled={deletingFiles.has(document.id)}
                        >
                          <ArrowDownTrayIcon className="w-4 h-4 text-gray-600" />
                        </button>
                        <button
                          onClick={() => handleView(document.id)}
                          className="p-1 hover:bg-gray-200 rounded transition-colors"
                          title="View"
                          disabled={deletingFiles.has(document.id)}
                        >
                          <EyeIcon className="w-4 h-4 text-gray-600" />
                        </button>
                        <button
                          onClick={() => handleDelete(document.id)}
                          className="p-1 hover:bg-red-200 rounded transition-colors disabled:opacity-50"
                          title={deletingFiles.has(document.id) ? "Deleting..." : "Delete"}
                          disabled={deletingFiles.has(document.id)}
                        >
                          {deletingFiles.has(document.id) ? (
                            <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                          ) : (
                            <TrashIcon className="w-4 h-4 text-red-600" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Documents;