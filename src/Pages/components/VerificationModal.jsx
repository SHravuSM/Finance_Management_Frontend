// // VerificationModal.jsx
// import React, { useState } from "react";
// import { X, Check, AlertTriangle, Download, Eye } from "lucide-react";

// const VerificationModal = ({ 
//   isOpen, 
//   onClose, 
//   uploadedFiles, 
//   extractedData, 
//   onVerifyAndStore 
// }) => {
//   const [verifiedData, setVerifiedData] = useState(
//     extractedData?.segregated_results || {}
//   );
//   const [currentFileIndex, setCurrentFileIndex] = useState(0);
//   const [editingField, setEditingField] = useState(null);

//   if (!isOpen || !extractedData) return null;

//   const currentFile = uploadedFiles[currentFileIndex];
//   const currentData = verifiedData[Object.keys(verifiedData)[currentFileIndex]];
//   const fileKeys = Object.keys(verifiedData);

//   const handleFieldEdit = (fieldPath, newValue) => {
//     const [fileKey, ...fieldKeys] = fieldPath.split('.');
//     setVerifiedData(prev => ({
//       ...prev,
//       [fileKey]: {
//         ...prev[fileKey],
//         [fieldKeys.join('.')]: newValue
//       }
//     }));
//   };

//   const handleVerifyAndStore = () => {
//     // Pass verified data to parent component
//     onVerifyAndStore({
//       ...extractedData,
//       segregated_results: verifiedData
//     });
//     onClose();
//   };

//   const EditableField = ({ label, value, fieldPath, type = "text" }) => {
//     const [isEditing, setIsEditing] = useState(false);
//     const [tempValue, setTempValue] = useState(value || '');

//     const handleSave = () => {
//       handleFieldEdit(fieldPath, tempValue);
//       setIsEditing(false);
//     };

//     return (
//       <div className="mb-3">
//         <label className="block text-sm font-medium text-gray-700 mb-1">
//           {label}
//         </label>
//         {isEditing ? (
//           <div className="flex gap-2">
//             <input
//               type={type}
//               value={tempValue}
//               onChange={(e) => setTempValue(e.target.value)}
//               className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//               autoFocus
//             />
//             <button
//               onClick={handleSave}
//               className="px-3 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
//             >
//               <Check className="w-4 h-4" />
//             </button>
//             <button
//               onClick={() => {
//                 setIsEditing(false);
//                 setTempValue(value || '');
//               }}
//               className="px-3 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
//             >
//               <X className="w-4 h-4" />
//             </button>
//           </div>
//         ) : (
//           <div 
//             className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-md cursor-pointer hover:bg-gray-100 min-h-[40px] flex items-center"
//             onClick={() => setIsEditing(true)}
//           >
//             <span className={value ? 'text-gray-900' : 'text-gray-400 italic'}>
//               {value || 'Click to add value'}
//             </span>
//           </div>
//         )}
//       </div>
//     );
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
//         {/* Header */}
//         <div className="bg-blue-600 text-white p-4 flex items-center justify-between">
//           <div>
//             <h2 className="text-xl font-semibold">Verify Extracted Data</h2>
//             <p className="text-blue-100 text-sm">
//               Review and correct the extracted information before storing
//             </p>
//           </div>
//           <button
//             onClick={onClose}
//             className="text-white hover:text-gray-200 p-1"
//           >
//             <X className="w-6 h-6" />
//           </button>
//         </div>

//         {/* File Navigation */}
//         <div className="border-b border-gray-200 p-4">
//           <div className="flex items-center justify-between mb-4">
//             <h3 className="text-lg font-medium text-gray-900">
//               File {currentFileIndex + 1} of {fileKeys.length}
//             </h3>
//             <div className="flex gap-2">
//               <button
//                 onClick={() => setCurrentFileIndex(Math.max(0, currentFileIndex - 1))}
//                 disabled={currentFileIndex === 0}
//                 className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-md disabled:opacity-50"
//               >
//                 Previous
//               </button>
//               <button
//                 onClick={() => setCurrentFileIndex(Math.min(fileKeys.length - 1, currentFileIndex + 1))}
//                 disabled={currentFileIndex === fileKeys.length - 1}
//                 className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-md disabled:opacity-50"
//               >
//                 Next
//               </button>
//             </div>
//           </div>
//           <div className="text-sm text-gray-600">
//             <span className="font-medium">File:</span> {currentFile?.name}
//           </div>
//         </div>

//         {/* Content */}
//         <div className="flex h-96">
//           {/* Left Side - File Preview */}
//           <div className="w-1/2 border-r border-gray-200 p-4">
//             <h4 className="text-md font-semibold text-gray-800 mb-3 flex items-center gap-2">
//               <Eye className="w-4 h-4" />
//               Uploaded File
//             </h4>
//             <div className="bg-gray-50 border border-gray-200 rounded-lg h-80 flex items-center justify-center">
//               {currentFile?.type?.includes('image') ? (
//                 <img
//                   src={URL.createObjectURL(currentFile)}
//                   alt="Uploaded file"
//                   className="max-w-full max-h-full object-contain"
//                 />
//               ) : (
//                 <div className="text-center text-gray-500">
//                   <div className="text-4xl mb-2">📄</div>
//                   <div className="text-sm">{currentFile?.name}</div>
//                   <div className="text-xs text-gray-400 mt-1">
//                     {(currentFile?.size / 1024).toFixed(2)} KB
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Right Side - Extracted Data */}
//           <div className="w-1/2 p-4 overflow-y-auto">
//             <h4 className="text-md font-semibold text-gray-800 mb-3 flex items-center gap-2">
//               <AlertTriangle className="w-4 h-4 text-yellow-500" />
//               Extracted Data (Click to Edit)
//             </h4>
            
//             {currentData && (
//               <div className="space-y-3">
//                 {/* Document Type */}
//                 <EditableField
//                   label="Document Type"
//                   value={currentData.document_type}
//                   fieldPath={`${fileKeys[currentFileIndex]}.document_type`}
//                 />

//                 {/* Common Fields Based on Document Type */}
//                 {currentData.document_type === 'invoice' && (
//                   <>
//                     <EditableField
//                       label="Invoice Number"
//                       value={currentData.invoice_number}
//                       fieldPath={`${fileKeys[currentFileIndex]}.invoice_number`}
//                     />
//                     <EditableField
//                       label="Date"
//                       value={currentData.date}
//                       fieldPath={`${fileKeys[currentFileIndex]}.date`}
//                       type="date"
//                     />
//                     <EditableField
//                       label="Vendor/Supplier"
//                       value={currentData.vendor}
//                       fieldPath={`${fileKeys[currentFileIndex]}.vendor`}
//                     />
//                     <EditableField
//                       label="Total Amount"
//                       value={currentData.total_amount}
//                       fieldPath={`${fileKeys[currentFileIndex]}.total_amount`}
//                       type="number"
//                     />
//                     <EditableField
//                       label="Tax Amount"
//                       value={currentData.tax_amount}
//                       fieldPath={`${fileKeys[currentFileIndex]}.tax_amount`}
//                       type="number"
//                     />
//                   </>
//                 )}

//                 {currentData.document_type === 'receipt' && (
//                   <>
//                     <EditableField
//                       label="Receipt Number"
//                       value={currentData.receipt_number}
//                       fieldPath={`${fileKeys[currentFileIndex]}.receipt_number`}
//                     />
//                     <EditableField
//                       label="Date"
//                       value={currentData.date}
//                       fieldPath={`${fileKeys[currentFileIndex]}.date`}
//                       type="date"
//                     />
//                     <EditableField
//                       label="Merchant"
//                       value={currentData.merchant}
//                       fieldPath={`${fileKeys[currentFileIndex]}.merchant`}
//                     />
//                     <EditableField
//                       label="Amount"
//                       value={currentData.amount}
//                       fieldPath={`${fileKeys[currentFileIndex]}.amount`}
//                       type="number"
//                     />
//                   </>
//                 )}

//                 {currentData.document_type === 'bank_statement' && (
//                   <>
//                     <EditableField
//                       label="Bank Name"
//                       value={currentData.bank_name}
//                       fieldPath={`${fileKeys[currentFileIndex]}.bank_name`}
//                     />
//                     <EditableField
//                       label="Account Number"
//                       value={currentData.account_number}
//                       fieldPath={`${fileKeys[currentFileIndex]}.account_number`}
//                     />
//                     <EditableField
//                       label="Statement Period"
//                       value={currentData.statement_period}
//                       fieldPath={`${fileKeys[currentFileIndex]}.statement_period`}
//                     />
//                     <EditableField
//                       label="Opening Balance"
//                       value={currentData.opening_balance}
//                       fieldPath={`${fileKeys[currentFileIndex]}.opening_balance`}
//                       type="number"
//                     />
//                     <EditableField
//                       label="Closing Balance"
//                       value={currentData.closing_balance}
//                       fieldPath={`${fileKeys[currentFileIndex]}.closing_balance`}
//                       type="number"
//                     />
//                   </>
//                 )}

//                 {/* Confidence Score */}
//                 <div className="mt-4 p-3 bg-gray-50 rounded-lg">
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm font-medium text-gray-700">
//                       Extraction Confidence
//                     </span>
//                     <span className={`text-sm font-semibold ${
//                       (currentData.confidence || 0.8) > 0.8 
//                         ? 'text-green-600' 
//                         : (currentData.confidence || 0.8) > 0.6 
//                         ? 'text-yellow-600' 
//                         : 'text-red-600'
//                     }`}>
//                       {((currentData.confidence || 0.8) * 100).toFixed(1)}%
//                     </span>
//                   </div>
//                   <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
//                     <div
//                       className={`h-2 rounded-full ${
//                         (currentData.confidence || 0.8) > 0.8 
//                           ? 'bg-green-500' 
//                           : (currentData.confidence || 0.8) > 0.6 
//                           ? 'bg-yellow-500' 
//                           : 'bg-red-500'
//                       }`}
//                       style={{ width: `${(currentData.confidence || 0.8) * 100}%` }}
//                     />
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="border-t border-gray-200 p-4 flex items-center justify-between">
//           <div className="text-sm text-gray-600">
//             <span className="font-medium">Progress:</span> {currentFileIndex + 1} of {fileKeys.length} files verified
//           </div>
//           <div className="flex gap-3">
//             <button
//               onClick={onClose}
//               className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
//             >
//               Cancel
//             </button>
//             <button
//               onClick={handleVerifyAndStore}
//               className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2"
//             >
//               <Check className="w-4 h-4" />
//               Verify & Store All
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default VerificationModal;

// VerificationModal.jsx

// import React, { useState, useEffect } from "react";
// import { X, Check, AlertTriangle, Download, Eye } from "lucide-react";

// const VerificationModal = ({ 
//   isOpen, 
//   onClose, 
//   uploadedFiles, 
//   extractedData, 
//   onVerifyAndStore 
// }) => {
//   const [verifiedData, setVerifiedData] = useState({});
//   const [currentFileIndex, setCurrentFileIndex] = useState(0);
//   const [editingField, setEditingField] = useState(null);

//   // Initialize verified data when modal opens
//   useEffect(() => {
//     if (extractedData?.segregated_results) {
//       setVerifiedData(extractedData.segregated_results);
//     }
//   }, [extractedData]);

//   if (!isOpen || !extractedData || !uploadedFiles) return null;

//   const segregatedResults = extractedData.segregated_results || {};
//   const fileKeys = Object.keys(segregatedResults);
//   const currentFileKey = fileKeys[currentFileIndex];
//   const currentFile = uploadedFiles[currentFileIndex];
//   const currentData = segregatedResults[currentFileKey];

//   // Debug logs
//   console.log("Segregated Results:", segregatedResults);
//   console.log("Current File Key:", currentFileKey);
//   console.log("Current Data:", currentData);
//   console.log("Uploaded Files:", uploadedFiles);

//   const handleFieldEdit = (fieldKey, newValue) => {
//     setVerifiedData(prev => ({
//       ...prev,
//       [currentFileKey]: {
//         ...prev[currentFileKey],
//         [fieldKey]: newValue
//       }
//     }));
//   };

//   const handleVerifyAndStore = () => {
//     // Pass verified data to parent component
//     onVerifyAndStore({
//       ...extractedData,
//       segregated_results: verifiedData
//     });
//   };

//   const EditableField = ({ label, value, fieldKey, type = "text" }) => {
//     const [isEditing, setIsEditing] = useState(false);
//     const [tempValue, setTempValue] = useState(value || '');

//     useEffect(() => {
//       setTempValue(value || '');
//     }, [value]);

//     const handleSave = () => {
//       handleFieldEdit(fieldKey, tempValue);
//       setIsEditing(false);
//     };

//     const handleCancel = () => {
//       setIsEditing(false);
//       setTempValue(value || '');
//     };

//     return (
//       <div className="mb-3">
//         <label className="block text-sm font-medium text-gray-700 mb-1">
//           {label}
//         </label>
//         {isEditing ? (
//           <div className="flex gap-2">
//             <input
//               type={type}
//               value={tempValue}
//               onChange={(e) => setTempValue(e.target.value)}
//               className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
//               autoFocus
//               onKeyPress={(e) => {
//                 if (e.key === 'Enter') handleSave();
//                 if (e.key === 'Escape') handleCancel();
//               }}
//             />
//             <button
//               onClick={handleSave}
//               className="px-3 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 flex items-center"
//             >
//               <Check className="w-4 h-4" />
//             </button>
//             <button
//               onClick={handleCancel}
//               className="px-3 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 flex items-center"
//             >
//               <X className="w-4 h-4" />
//             </button>
//           </div>
//         ) : (
//           <div 
//             className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-md cursor-pointer hover:bg-gray-100 min-h-[40px] flex items-center transition-colors"
//             onClick={() => setIsEditing(true)}
//           >
//             <span className={value ? 'text-gray-900' : 'text-gray-400 italic'}>
//               {value || 'Click to add value'}
//             </span>
//           </div>
//         )}
//       </div>
//     );
//   };

//   // If no files or data available
//   if (!currentFile || !currentData) {
//     return (
//       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//         <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
//           <div className="text-center">
//             <AlertTriangle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
//             <h2 className="text-xl font-semibold text-gray-900 mb-2">No Data Available</h2>
//             <p className="text-gray-600 mb-4">
//               Unable to load extracted data for verification.
//             </p>
//             <button
//               onClick={onClose}
//               className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-lg shadow-xl max-w-7xl w-full max-h-[95vh] overflow-hidden">
//         {/* Header */}
//         <div className="bg-blue-600 text-white p-4 flex items-center justify-between">
//           <div>
//             <h2 className="text-xl font-semibold">Verify Extracted Data</h2>
//             <p className="text-blue-100 text-sm">
//               Review and correct the extracted information before storing
//             </p>
//           </div>
//           <button
//             onClick={onClose}
//             className="text-white hover:text-gray-200 p-1 rounded-full hover:bg-blue-700 transition-colors"
//           >
//             <X className="w-6 h-6" />
//           </button>
//         </div>

//         {/* File Navigation */}
//         <div className="border-b border-gray-200 p-4 bg-gray-50">
//           <div className="flex items-center justify-between mb-3">
//             <h3 className="text-lg font-medium text-gray-900">
//               File {currentFileIndex + 1} of {fileKeys.length}: {currentFile?.name}
//             </h3>
//             <div className="flex gap-2">
//               <button
//                 onClick={() => setCurrentFileIndex(Math.max(0, currentFileIndex - 1))}
//                 disabled={currentFileIndex === 0}
//                 className="px-3 py-1.5 text-sm bg-white border border-gray-300 text-gray-700 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
//               >
//                 Previous
//               </button>
//               <button
//                 onClick={() => setCurrentFileIndex(Math.min(fileKeys.length - 1, currentFileIndex + 1))}
//                 disabled={currentFileIndex === fileKeys.length - 1}
//                 className="px-3 py-1.5 text-sm bg-white border border-gray-300 text-gray-700 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
//               >
//                 Next
//               </button>
//             </div>
//           </div>
//           <div className="flex items-center gap-4 text-sm text-gray-600">
//             <span><span className="font-medium">File:</span> {currentFile?.name}</span>
//             <span><span className="font-medium">Size:</span> {(currentFile?.size / 1024).toFixed(2)} KB</span>
//             <span><span className="font-medium">Type:</span> {currentFile?.type}</span>
//           </div>
//         </div>

//         {/* Content */}
//         <div className="flex h-[500px]">
//           {/* Left Side - File Preview */}
//           <div className="w-1/2 border-r border-gray-200 p-4 overflow-hidden">
//             <h4 className="text-md font-semibold text-gray-800 mb-3 flex items-center gap-2">
//               <Eye className="w-4 h-4" />
//               Uploaded File Preview
//             </h4>
//             <div className="bg-gray-50 border border-gray-200 rounded-lg h-full flex items-center justify-center overflow-hidden">
//               {currentFile?.type?.startsWith('image/') ? (
//                 <img
//                   src={URL.createObjectURL(currentFile)}
//                   alt="Uploaded file"
//                   className="max-w-full max-h-full object-contain"
//                   onError={(e) => {
//                     console.error('Image load error:', e);
//                     e.target.style.display = 'none';
//                     e.target.nextSibling.style.display = 'block';
//                   }}
//                 />
//               ) : (
//                 <div className="text-center text-gray-500">
//                   <div className="text-6xl mb-4">📄</div>
//                   <div className="text-lg font-medium">{currentFile?.name}</div>
//                   <div className="text-sm text-gray-400 mt-2">
//                     {(currentFile?.size / 1024).toFixed(2)} KB
//                   </div>
//                   <div className="text-xs text-gray-400 mt-1">
//                     {currentFile?.type || 'Unknown type'}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Right Side - Extracted Data */}
//           <div className="w-1/2 p-4 overflow-y-auto">
//             <h4 className="text-md font-semibold text-gray-800 mb-3 flex items-center gap-2">
//               <AlertTriangle className="w-4 h-4 text-yellow-500" />
//               Extracted Data (Click to Edit)
//             </h4>
            
//             <div className="space-y-4">
//               {/* Document Type */}
//               <EditableField
//                 label="Document Type"
//                 value={currentData?.document_type || currentData?.type}
//                 fieldKey="document_type"
//               />

//               {/* Common Fields */}
//               <EditableField
//                 label="Date"
//                 value={currentData?.date || currentData?.invoice_date || currentData?.transaction_date}
//                 fieldKey="date"
//                 type="date"
//               />

//               {/* Conditional fields based on document type */}
//               {(currentData?.document_type === 'invoice' || currentData?.type === 'invoice') && (
//                 <>
//                   <EditableField
//                     label="Invoice Number"
//                     value={currentData?.invoice_number || currentData?.number}
//                     fieldKey="invoice_number"
//                   />
//                   <EditableField
//                     label="Vendor/Supplier"
//                     value={currentData?.vendor || currentData?.supplier || currentData?.from}
//                     fieldKey="vendor"
//                   />
//                   <EditableField
//                     label="Total Amount"
//                     value={currentData?.total_amount || currentData?.amount || currentData?.total}
//                     fieldKey="total_amount"
//                     type="number"
//                   />
//                   <EditableField
//                     label="Tax Amount"
//                     value={currentData?.tax_amount || currentData?.tax}
//                     fieldKey="tax_amount"
//                     type="number"
//                   />
//                   <EditableField
//                     label="Currency"
//                     value={currentData?.currency || 'INR'}
//                     fieldKey="currency"
//                   />
//                 </>
//               )}

//               {(currentData?.document_type === 'receipt' || currentData?.type === 'receipt') && (
//                 <>
//                   <EditableField
//                     label="Receipt Number"
//                     value={currentData?.receipt_number || currentData?.number}
//                     fieldKey="receipt_number"
//                   />
//                   <EditableField
//                     label="Merchant"
//                     value={currentData?.merchant || currentData?.vendor}
//                     fieldKey="merchant"
//                   />
//                   <EditableField
//                     label="Amount"
//                     value={currentData?.amount || currentData?.total}
//                     fieldKey="amount"
//                     type="number"
//                   />
//                 </>
//               )}

//               {(currentData?.document_type === 'bank_statement' || currentData?.type === 'bank_statement') && (
//                 <>
//                   <EditableField
//                     label="Bank Name"
//                     value={currentData?.bank_name || currentData?.bank}
//                     fieldKey="bank_name"
//                   />
//                   <EditableField
//                     label="Account Number"
//                     value={currentData?.account_number || currentData?.account}
//                     fieldKey="account_number"
//                   />
//                   <EditableField
//                     label="Statement Period"
//                     value={currentData?.statement_period || currentData?.period}
//                     fieldKey="statement_period"
//                   />
//                   <EditableField
//                     label="Opening Balance"
//                     value={currentData?.opening_balance}
//                     fieldKey="opening_balance"
//                     type="number"
//                   />
//                   <EditableField
//                     label="Closing Balance"
//                     value={currentData?.closing_balance}
//                     fieldKey="closing_balance"
//                     type="number"
//                   />
//                 </>
//               )}

//               {/* Additional fields that might be present */}
//               {currentData?.description && (
//                 <EditableField
//                   label="Description"
//                   value={currentData.description}
//                   fieldKey="description"
//                 />
//               )}

//               {/* Confidence Score */}
//               <div className="mt-6 p-4 bg-gray-50 rounded-lg border">
//                 <div className="flex items-center justify-between mb-2">
//                   <span className="text-sm font-medium text-gray-700">
//                     Extraction Confidence
//                   </span>
//                   <span className={`text-sm font-semibold ${
//                     (currentData?.confidence || 0.8) > 0.8 
//                       ? 'text-green-600' 
//                       : (currentData?.confidence || 0.8) > 0.6 
//                       ? 'text-yellow-600' 
//                       : 'text-red-600'
//                   }`}>
//                     {((currentData?.confidence || 0.8) * 100).toFixed(1)}%
//                   </span>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-2">
//                   <div
//                     className={`h-2 rounded-full transition-all duration-300 ${
//                       (currentData?.confidence || 0.8) > 0.8 
//                         ? 'bg-green-500' 
//                         : (currentData?.confidence || 0.8) > 0.6 
//                         ? 'bg-yellow-500' 
//                         : 'bg-red-500'
//                     }`}
//                     style={{ width: `${(currentData?.confidence || 0.8) * 100}%` }}
//                   />
//                 </div>
//               </div>

//               {/* Raw Data Preview (for debugging) */}
//               <details className="mt-4">
//                 <summary className="cursor-pointer text-sm text-gray-600 hover:text-gray-800">
//                   Show Raw Extracted Data
//                 </summary>
//                 <pre className="mt-2 p-3 bg-gray-100 rounded text-xs overflow-auto max-h-32">
//                   {JSON.stringify(currentData, null, 2)}
//                 </pre>
//               </details>
//             </div>
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="border-t border-gray-200 p-4 flex items-center justify-between bg-gray-50">
//           <div className="text-sm text-gray-600">
//             <span className="font-medium">Progress:</span> {currentFileIndex + 1} of {fileKeys.length} files reviewed
//           </div>
//           <div className="flex gap-3">
//             <button
//               onClick={onClose}
//               className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
//             >
//               Cancel
//             </button>
//             <button
//               onClick={handleVerifyAndStore}
//               className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2 transition-colors"
//             >
//               <Check className="w-4 h-4" />
//               Verify & Store All Files
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default VerificationModal;
