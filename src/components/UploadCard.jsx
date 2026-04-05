// import { useState, useRef } from 'react';

// const UploadCard = ({ title, description, icon: Icon, onFileUpload, acceptedTypes = "*", multiple = false }) => {
//   const [isDragOver, setIsDragOver] = useState(false);
//   const [uploadStatus, setUploadStatus] = useState('idle'); // idle, uploading, success, error
//   const [selectedFiles, setSelectedFiles] = useState([]);
//   const fileInputRef = useRef(null);

//   const handleDragOver = (e) => {
//     e.preventDefault();
//     setIsDragOver(true);
//   };

//   const handleDragLeave = (e) => {
//     e.preventDefault();
//     setIsDragOver(false);
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     setIsDragOver(false);
//     const files = Array.from(e.dataTransfer.files);
//     handleFiles(files);
//   };

//   const handleFileSelect = (e) => {
//     const files = Array.from(e.target.files);
//     handleFiles(files);
//   };

//   const handleFiles = async (files) => {
//     if (files.length === 0) return;

//     setSelectedFiles(files);
//     setUploadStatus('uploading');

//     try {
//       // Call the upload function passed as prop
//       if (onFileUpload) {
//         await onFileUpload(files);
//         setUploadStatus('success');
//       }
//     } catch (error) {
//       console.error('Upload failed:', error);
//       setUploadStatus('error');
//     }

//     // Reset status after 3 seconds
//     setTimeout(() => {
//       setUploadStatus('idle');
//       setSelectedFiles([]);
//     }, 3000);
//   };

//   const handleClick = () => {
//     fileInputRef.current?.click();
//   };

//   const getStatusColor = () => {
//     switch (uploadStatus) {
//       case 'uploading': return 'border-yellow-400 bg-yellow-50';
//       case 'success': return 'border-green-400 bg-green-50';
//       case 'error': return 'border-red-400 bg-red-50';
//       default: return isDragOver ? 'border-blue-400 bg-blue-50' : 'border-gray-300 bg-white';
//     }
//   };

//   const getStatusText = () => {
//     switch (uploadStatus) {
//       case 'uploading': return 'Uploading...';
//       case 'success': return 'Upload successful!';
//       case 'error': return 'Upload failed. Please try again.';
//       default: return 'Click here or drag and drop files';
//     }
//   };

//   return (
//     <div
//       className={`rounded-lg p-8 shadow-sm border border-dashed transition-all duration-200 cursor-pointer ${getStatusColor()} hover:border-blue-400`}
//       onDragOver={handleDragOver}
//       onDragLeave={handleDragLeave}
//       onDrop={handleDrop}
//       onClick={handleClick}
//     >
//       <div className="text-center">
//         <Icon className={`w-12 h-12 mx-auto mb-4 ${
//           uploadStatus === 'uploading' ? 'text-yellow-500' :
//           uploadStatus === 'success' ? 'text-green-500' :
//           uploadStatus === 'error' ? 'text-red-500' :
//           'text-blue-500'
//         }`} />

//         <h3 className="text-lg font-medium text-gray-800 mb-2">{title}</h3>
//         <p className="text-gray-600 text-sm mb-4">{description}</p>

//         {selectedFiles.length > 0 && (
//           <div className="mb-4">
//             <p className="text-sm text-gray-700 mb-2">Selected files:</p>
//             {selectedFiles.map((file, index) => (
//               <p key={index} className="text-xs text-gray-600">{file.name}</p>
//             ))}
//           </div>
//         )}

//         <input
//           ref={fileInputRef}
//           type="file"
//           className="hidden"
//           onChange={handleFileSelect}
//           accept={acceptedTypes}
//           multiple={multiple}
//         />

//         <p className={`text-sm ${
//           uploadStatus === 'uploading' ? 'text-yellow-600' :
//           uploadStatus === 'success' ? 'text-green-600' :
//           uploadStatus === 'error' ? 'text-red-600' :
//           'text-blue-500'
//         }`}>
//           {getStatusText()}
//         </p>

//         {uploadStatus === 'uploading' && (
//           <div className="mt-2">
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div className="bg-blue-500 h-2 rounded-full animate-pulse" style={{width: '60%'}}></div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default UploadCard;

// import { useState, useRef } from 'react';

// const UploadCard = ({
//   title,
//   description,
//   icon: Icon,
//   onFileUpload,
//   acceptedTypes = "*",
//   multiple = true
// }) => {
//   const [isDragOver, setIsDragOver] = useState(false);
//   const [uploadStatus, setUploadStatus] = useState('idle'); // idle, uploading, success, error
//   const [selectedFiles, setSelectedFiles] = useState([]);
//   const [processingResults, setProcessingResults] = useState(null);
//   const [uploadProgress, setUploadProgress] = useState(0);
//   const fileInputRef = useRef(null);

//   const handleDragOver = (e) => {
//     e.preventDefault();
//     setIsDragOver(true);
//   };

//   const handleDragLeave = (e) => {
//     e.preventDefault();
//     setIsDragOver(false);
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     setIsDragOver(false);
//     const files = Array.from(e.dataTransfer.files);
//     handleFiles(files);
//   };

//   const handleFileSelect = (e) => {
//     const files = Array.from(e.target.files);
//     handleFiles(files);
//   };

//   const handleFiles = async (files) => {
//     if (files.length === 0) return;

//     setSelectedFiles(files);
//     setUploadStatus('uploading');
//     setUploadProgress(0);

//     try {
//       const formData = new FormData();
//       files.forEach((file) => {
//         formData.append('files', file);
//       });

//       // Simulate progress
//       const progressInterval = setInterval(() => {
//         setUploadProgress(prev => {
//           if (prev >= 90) {
//             clearInterval(progressInterval);
//             return 90;
//           }
//           return prev + 10;
//         });
//       }, 500);

//       const response = await fetch('http://localhost:8000/analyze-finance', {
//         method: 'POST',
//         body: formData,
//       });

//       clearInterval(progressInterval);
//       setUploadProgress(100);

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const result = await response.json();
//       setProcessingResults(result);
//       setUploadStatus('success');

//       // Call the onFileUpload prop with the results
//       if (onFileUpload) {
//         await onFileUpload(result);
//       }
//     } catch (error) {
//       console.error('Upload failed:', error);
//       setUploadStatus('error');
//       setProcessingResults({ error: error.message });
//     }

//     // Reset status after 6 seconds
//     setTimeout(() => {
//       setUploadStatus('idle');
//       setSelectedFiles([]);
//       setProcessingResults(null);
//       setUploadProgress(0);
//     }, 6000);
//   };

//   const handleClick = () => {
//     if (uploadStatus !== 'uploading') {
//       fileInputRef.current?.click();
//     }
//   };

//   const getStatusColor = () => {
//     switch (uploadStatus) {
//       case 'uploading':
//         return 'border-yellow-400 bg-yellow-50';
//       case 'success':
//         return 'border-green-400 bg-green-50';
//       case 'error':
//         return 'border-red-400 bg-red-50';
//       default:
//         return isDragOver ? 'border-blue-400 bg-blue-50' : 'border-gray-300 bg-white hover:bg-gray-50';
//     }
//   };

//   const getStatusText = () => {
//     switch (uploadStatus) {
//       case 'uploading':
//         return `Processing ${selectedFiles.length} file${selectedFiles.length > 1 ? 's' : ''}...`;
//       case 'success':
//         return 'Upload and processing completed!';
//       case 'error':
//         return 'Upload failed. Please try again.';
//       default:
//         return 'Click here or drag and drop files';
//     }
//   };

//   const formatFileSize = (bytes) => {
//     if (bytes === 0) return '0 Bytes';
//     const k = 1024;
//     const sizes = ['Bytes', 'KB', 'MB', 'GB'];
//     const i = Math.floor(Math.log(bytes) / Math.log(k));
//     return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
//   };

//   return (
//     <div
//       className={`relative border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all duration-200 ${getStatusColor()}`}
//       onDragOver={handleDragOver}
//       onDragLeave={handleDragLeave}
//       onDrop={handleDrop}
//       onClick={handleClick}
//     >
//       <input
//         ref={fileInputRef}
//         type="file"
//         multiple={multiple}
//         accept={acceptedTypes}
//         onChange={handleFileSelect}
//         className="hidden"
//         disabled={uploadStatus === 'uploading'}
//       />

//       <div className="flex flex-col items-center space-y-4">
//         <Icon className={`w-12 h-12 ${uploadStatus === 'uploading' ? 'text-yellow-500 animate-pulse' : uploadStatus === 'success' ? 'text-green-500' : uploadStatus === 'error' ? 'text-red-500' : 'text-gray-400'}`} />

//         <div>
//           <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
//           <p className="text-sm text-gray-500 mt-1">{description}</p>
//         </div>

//         {selectedFiles.length > 0 && (
//           <div className="w-full max-w-md">
//             <p className="text-sm font-medium text-gray-600 mb-2">
//               Selected files ({selectedFiles.length}):
//             </p>
//             <div className="max-h-32 overflow-y-auto">
//               {selectedFiles.map((file, index) => (
//                 <div key={index} className="text-xs text-gray-600 bg-gray-100 px-3 py-2 rounded mb-1 flex justify-between items-center">
//                   <span className="truncate flex-1 mr-2">{file.name}</span>
//                   <span className="text-gray-400">{formatFileSize(file.size)}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {uploadStatus === 'uploading' && (
//           <div className="w-full max-w-md">
//             <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
//               <div
//                 className="bg-blue-600 h-3 rounded-full transition-all duration-500 ease-out"
//                 style={{ width: `${uploadProgress}%` }}
//               ></div>
//             </div>
//             <div className="text-xs text-gray-600">{uploadProgress}% Complete</div>
//           </div>
//         )}

//         {processingResults && uploadStatus === 'success' && (
//           <div className="w-full max-w-md bg-green-50 border border-green-200 rounded-lg p-4 text-left">
//             <h4 className="text-sm font-semibold text-green-800 mb-3 flex items-center">
//               <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//               </svg>
//               Processing Results
//             </h4>
//             <div className="space-y-2 text-sm">
//               <div className="flex justify-between">
//                 <span className="text-green-700">✅ Successful:</span>
//                 <span className="font-semibold text-green-800">{processingResults.successful || 0}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-red-700">❌ Failed:</span>
//                 <span className="font-semibold text-red-800">{processingResults.failed || 0}</span>
//               </div>
//               {processingResults.document_types_found && processingResults.document_types_found.length > 0 && (
//                 <div className="pt-2 border-t border-green-200">
//                   <span className="text-green-700 text-xs font-medium">Document Types Detected:</span>
//                   <div className="flex flex-wrap gap-1 mt-1">
//                     {processingResults.document_types_found.map((type, index) => (
//                       <span
//                         key={index}
//                         className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium"
//                       >
//                         {type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         )}

//         {processingResults && uploadStatus === 'error' && (
//           <div className="w-full max-w-md bg-red-50 border border-red-200 rounded-lg p-4 text-left">
//             <h4 className="text-sm font-semibold text-red-800 mb-2 flex items-center">
//               <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//               </svg>
//               Error Details
//             </h4>
//             <div className="text-sm text-red-700">
//               {processingResults.error || 'An unknown error occurred'}
//             </div>
//           </div>
//         )}

//         <div className="text-sm text-gray-600 font-medium">
//           {getStatusText()}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UploadCard;

import { useState, useRef } from "react";

export default function UploadCard({
  title,
  description,
  icon: Icon,
  onFileUpload,
  acceptedTypes = "*",
  multiple = false,
}) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadStatus, setUploadStatus] = useState("idle"); // idle, uploading, success, error
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploadResult, setUploadResult] = useState(null); // NEW: for backend feedback
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    handleFiles(files);
  };

  const handleFiles = async (files) => {
    if (files.length === 0) return;
    setSelectedFiles(files);
    setUploadStatus("uploading");
    setUploadResult(null);
    try {
      if (onFileUpload) {
        const result = await onFileUpload(files); // Expecting result from backend
        setUploadStatus("success");
        setUploadResult(result); // Store backend feedback (may include doc type etc)
      }
    } catch (error) {
      console.error("Upload failed:", error);
      setUploadStatus("error");
      setUploadResult({ error: error?.message || "Upload failed." });
    }
    // Reset status after 3 seconds
    setTimeout(() => {
      setUploadStatus("idle");
      setSelectedFiles([]);
      setUploadResult(null);
    }, 3000);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const getStatusColor = () => {
    switch (uploadStatus) {
      case "uploading":
        return "border-yellow-400 bg-yellow-50";
      case "success":
        return "border-green-400 bg-green-50";
      case "error":
        return "border-red-400 bg-red-50";
      default:
        return isDragOver
          ? "border-blue-400 bg-blue-50"
          : "border-gray-300 bg-white";
    }
  };

  const getStatusText = () => {
    switch (uploadStatus) {
      case "uploading":
        return "Uploading...";
      case "success":
        return "Upload successful!";
      case "error":
        return "Upload failed. Please try again.";
      default:
        return "Click here or drag and drop files";
    }
  };

  return (
    <div
      className={`rounded-lg p-8 shadow-sm border border-dashed transition-all duration-200 cursor-pointer ${getStatusColor()} hover:border-blue-400`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
    >
      <div className="text-center">
        <Icon
          className={`w-12 h-12 mx-auto mb-4 ${
            uploadStatus === "uploading"
              ? "text-yellow-500"
              : uploadStatus === "success"
              ? "text-green-500"
              : uploadStatus === "error"
              ? "text-red-500"
              : "text-blue-500"
          }`}
        />

        <h3 className="text-lg font-medium text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{description}</p>

        {selectedFiles.length > 0 && (
          <div className="mb-4">
            <p className="text-sm text-gray-700 mb-2">Selected files:</p>
            {selectedFiles.map((file, index) => (
              <p key={index} className="text-xs text-gray-600">
                {file.name}
              </p>
            ))}
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          onChange={handleFileSelect}
          accept={acceptedTypes}
          multiple={multiple}
        />

        <p
          className={`text-sm ${
            uploadStatus === "uploading"
              ? "text-yellow-600"
              : uploadStatus === "success"
              ? "text-green-600"
              : uploadStatus === "error"
              ? "text-red-600"
              : "text-blue-500"
          }`}
        >
          {getStatusText()}
        </p>

        {uploadStatus === "uploading" && (
          <div className="mt-2">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full animate-pulse"
                style={{ width: "60%" }}
              ></div>
            </div>
          </div>
        )}

        {/* Show feedback from backend once upload is successful, if available */}
        {uploadStatus === "success" && uploadResult && (
          <div className="mt-4">
            {/* If error returned, show it */}
            {uploadResult.error ? (
              <p className="text-xs text-red-600">
                Error: {uploadResult.error}
              </p>
            ) : // Show detected document types too (example for /analyze-finance)
            uploadResult.document_types_found ? (
              <div>
                <p className="text-xs text-gray-700 mb-1 font-semibold">
                  Document Types Detected:
                </p>
                <div className="flex flex-wrap gap-1 justify-center">
                  {uploadResult.document_types_found.map((type, i) => (
                    <span
                      key={i}
                      className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs"
                    >
                      {type.replace("_", " ").toUpperCase()}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
