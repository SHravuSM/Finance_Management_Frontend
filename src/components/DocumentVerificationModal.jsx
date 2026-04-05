// import React, { useState, useEffect } from 'react';
// import { X, Edit3, Save, RotateCcw, FileText, Image, FileIcon } from 'lucide-react';

// const DocumentVerificationModal = ({ 
//   isOpen, 
//   onClose, 
//   documentData, 
//   onConfirm 
// }) => {
//   const [editableData, setEditableData] = useState(null);
//   const [isEditing, setIsEditing] = useState({});
//   const [documentUrl, setDocumentUrl] = useState(null);

//   useEffect(() => {
//     if (documentData && documentData.extracted_data) {
//       // Safe deep clone with validation
//       try {
//         setEditableData(JSON.parse(JSON.stringify(documentData.extracted_data)));
//       } catch (error) {
//         console.error('Error parsing document data:', error);
//         // Fallback to direct assignment if JSON methods fail
//         setEditableData({ ...documentData.extracted_data });
//       }
      
//       // Create URL for document preview
//       if (documentData.file) {
//         const url = URL.createObjectURL(documentData.file);
//         setDocumentUrl(url);
        
//         return () => URL.revokeObjectURL(url);
//       }
//     } else {
//       // Reset state if no valid document data
//       setEditableData(null);
//       setDocumentUrl(null);
//     }
//   }, [documentData]);

//   // Early return if modal is not open or data is not ready
//   if (!isOpen || !documentData || !documentData.extracted_data || !editableData) {
//     return null;
//   }

//   const handleEdit = (section, field, subfield = null) => {
//     const key = subfield ? `${section}.${field}.${subfield}` : `${section}.${field}`;
//     setIsEditing({ ...isEditing, [key]: true });
//   };

//   const handleSave = (section, field, subfield = null) => {
//     const key = subfield ? `${section}.${field}.${subfield}` : `${section}.${field}`;
//     setIsEditing({ ...isEditing, [key]: false });
//   };

//   const handleValueChange = (section, field, value, subfield = null) => {
//     const newData = { ...editableData };
    
//     // Ensure the section exists
//     if (!newData[section]) {
//       newData[section] = {};
//     }
    
//     if (subfield) {
//       // Ensure the field exists for nested properties
//       if (!newData[section][field]) {
//         newData[section][field] = {};
//       }
//       newData[section][field][subfield] = value;
//     } else {
//       newData[section][field] = value;
//     }
//     setEditableData(newData);
//   };

//   const handleLineItemChange = (index, field, value) => {
//     const newData = { ...editableData };
//     if (!newData.line_items) newData.line_items = [];
//     if (!newData.line_items[index]) newData.line_items[index] = {};
    
//     newData.line_items[index] = { ...newData.line_items[index], [field]: value };
    
//     // Recalculate amount if quantity or rate changes
//     if (field === 'quantity' || field === 'rate_per_item') {
//       const item = newData.line_items[index];
//       item.amount = (parseFloat(item.quantity) || 0) * (parseFloat(item.rate_per_item) || 0);
//     }
    
//     setEditableData(newData);
//   };

//   const renderEditableField = (section, field, label, value, subfield = null, type = 'text') => {
//     const key = subfield ? `${section}.${field}.${subfield}` : `${section}.${field}`;
//     const isCurrentlyEditing = isEditing[key];

//     // Safe value extraction
//     let displayValue = '';
//     try {
//       if (subfield && editableData[section] && editableData[section][field]) {
//         displayValue = editableData[section][field][subfield] || '';
//       } else if (!subfield && editableData[section]) {
//         displayValue = editableData[section][field] || '';
//       } else {
//         displayValue = value || '';
//       }
//     } catch (error) {
//       console.warn(`Error accessing ${key}:`, error);
//       displayValue = value || '';
//     }

//     return (
//       <div className="flex items-center justify-between py-2 border-b border-gray-100">
//         <label className="font-medium text-gray-700 w-1/3">{label}:</label>
//         <div className="flex items-center w-2/3">
//           {isCurrentlyEditing ? (
//             <div className="flex items-center w-full">
//               <input
//                 type={type}
//                 value={displayValue}
//                 onChange={(e) => handleValueChange(section, field, e.target.value, subfield)}
//                 className="flex-1 px-2 py-1 border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//               <button
//                 onClick={() => handleSave(section, field, subfield)}
//                 className="ml-2 p-1 text-green-600 hover:bg-green-50 rounded"
//               >
//                 <Save size={16} />
//               </button>
//             </div>
//           ) : (
//             <div className="flex items-center w-full">
//               <span className="flex-1 text-gray-900">{displayValue || 'N/A'}</span>
//               <button
//                 onClick={() => handleEdit(section, field, subfield)}
//                 className="ml-2 p-1 text-blue-600 hover:bg-blue-50 rounded"
//               >
//                 <Edit3 size={16} />
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     );
//   };

//   const DocumentPreview = () => {
//     const fileType = documentData.file?.type || '';
//     const fileName = documentData.filename || documentData.file?.name || '';

//     if (fileType.includes('pdf')) {
//       return (
//         <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center">
//           <div className="text-center">
//             <FileText className="mx-auto mb-4 text-gray-400" size={48} />
//             <p className="text-gray-600 mb-2">PDF Preview</p>
//             <p className="text-sm text-gray-500">{fileName}</p>
//             {documentUrl && (
//               <iframe
//                 src={documentUrl}
//                 className="w-full h-96 mt-4 border rounded"
//                 title="PDF Preview"
//               />
//             )}
//           </div>
//         </div>
//       );
//     }

//     if (fileType.includes('image')) {
//       return (
//         <div className="w-full h-full">
//           {documentUrl ? (
//             <img
//               src={documentUrl}
//               alt="Document preview"
//               className="w-full h-full object-contain rounded-lg"
//             />
//           ) : (
//             <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center">
//               <div className="text-center">
//                 <Image className="mx-auto mb-4 text-gray-400" size={48} />
//                 <p className="text-gray-600">Image Preview</p>
//               </div>
//             </div>
//           )}
//         </div>
//       );
//     }

//     return (
//       <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center">
//         <div className="text-center">
//           <FileIcon className="mx-auto mb-4 text-gray-400" size={48} />
//           <p className="text-gray-600 mb-2">Document Preview</p>
//           <p className="text-sm text-gray-500">{fileName}</p>
//         </div>
//       </div>
//     );
//   };

//   const renderTaxInvoiceDetails = () => (
//     <div className="space-y-6">
//       {/* Document Info */}
//       <div className="bg-blue-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-blue-800 mb-3">Document Information</h4>
//         {renderEditableField('document_info', 'invoice_number', 'Invoice Number', editableData.document_info?.invoice_number)}
//         {renderEditableField('document_info', 'invoice_date', 'Invoice Date', editableData.document_info?.invoice_date, null, 'date')}
//         {renderEditableField('document_info', 'due_date', 'Due Date', editableData.document_info?.due_date, null, 'date')}
//         {renderEditableField('document_info', 'place_of_supply', 'Place of Supply', editableData.document_info?.place_of_supply)}
//       </div>

//       {/* Seller Info */}
//       <div className="bg-green-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-green-800 mb-3">Seller Information</h4>
//         {renderEditableField('seller', 'name', 'Company Name', editableData.seller?.name)}
//         {renderEditableField('seller', 'gstin', 'GSTIN', editableData.seller?.gstin)}
//         {renderEditableField('seller', 'address', 'Street', editableData.seller?.address?.street, 'street')}
//         {renderEditableField('seller', 'address', 'City', editableData.seller?.address?.city, 'city')}
//         {renderEditableField('seller', 'contact', 'Phone', editableData.seller?.contact?.phone, 'phone')}
//         {renderEditableField('seller', 'contact', 'Email', editableData.seller?.contact?.email, 'email')}
//       </div>

//       {/* Buyer Info */}
//       <div className="bg-orange-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-orange-800 mb-3">Buyer Information</h4>
//         {renderEditableField('buyer', 'name', 'Company Name', editableData.buyer?.name)}
//         {renderEditableField('buyer', 'gstin', 'GSTIN', editableData.buyer?.gstin)}
//         {renderEditableField('buyer', 'billing_address', 'Billing Address', editableData.buyer?.billing_address?.street, 'street')}
//         {renderEditableField('buyer', 'shipping_address', 'Shipping Address', editableData.buyer?.shipping_address?.street, 'street')}
//       </div>

//       {/* Line Items */}
//       {editableData.line_items && editableData.line_items.length > 0 && (
//         <div className="bg-purple-50 p-4 rounded-lg">
//           <h4 className="font-semibold text-purple-800 mb-3">Line Items</h4>
//           <div className="overflow-x-auto">
//             <table className="w-full text-sm">
//               <thead>
//                 <tr className="border-b border-purple-200">
//                   <th className="text-left p-2">Description</th>
//                   <th className="text-left p-2">Quantity</th>
//                   <th className="text-left p-2">Rate</th>
//                   <th className="text-left p-2">Amount</th>
//                   <th className="text-left p-2">Tax %</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {editableData.line_items.map((item, index) => (
//                   <tr key={index} className="border-b border-purple-100">
//                     <td className="p-2">
//                       <input
//                         type="text"
//                         value={item.description || ''}
//                         onChange={(e) => handleLineItemChange(index, 'description', e.target.value)}
//                         className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
//                       />
//                     </td>
//                     <td className="p-2">
//                       <input
//                         type="number"
//                         value={item.quantity || ''}
//                         onChange={(e) => handleLineItemChange(index, 'quantity', parseFloat(e.target.value) || 0)}
//                         className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
//                       />
//                     </td>
//                     <td className="p-2">
//                       <input
//                         type="number"
//                         value={item.rate_per_item || ''}
//                         onChange={(e) => handleLineItemChange(index, 'rate_per_item', parseFloat(e.target.value) || 0)}
//                         className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
//                       />
//                     </td>
//                     <td className="p-2">
//                       <span className="text-gray-700">₹{(item.amount || 0).toFixed(2)}</span>
//                     </td>
//                     <td className="p-2">
//                       <input
//                         type="number"
//                         value={item.tax_rate_percent || ''}
//                         onChange={(e) => handleLineItemChange(index, 'tax_rate_percent', parseFloat(e.target.value) || 0)}
//                         className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
//                       />
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}

//       {/* Totals */}
//       <div className="bg-gray-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-gray-800 mb-3">Totals</h4>
//         {renderEditableField('totals', 'subtotal', 'Subtotal', editableData.totals?.subtotal, null, 'number')}
//         {renderEditableField('totals', 'cgst_amount', 'CGST Amount', editableData.totals?.cgst_amount, null, 'number')}
//         {renderEditableField('totals', 'sgst_amount', 'SGST Amount', editableData.totals?.sgst_amount, null, 'number')}
//         {renderEditableField('totals', 'grand_total', 'Grand Total', editableData.totals?.grand_total, null, 'number')}
//       </div>
//     </div>
//   );

//   const renderAccountStatementDetails = () => (
//     <div className="space-y-6">
//       {/* Document Info */}
//       <div className="bg-blue-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-blue-800 mb-3">Statement Information</h4>
//         {renderEditableField('document_info', 'statement_period_start', 'Period Start', editableData.document_info?.statement_period_start, null, 'date')}
//         {renderEditableField('document_info', 'statement_period_end', 'Period End', editableData.document_info?.statement_period_end, null, 'date')}
//         {renderEditableField('document_info', 'currency', 'Currency', editableData.document_info?.currency)}
//       </div>

//       {/* Account Summary */}
//       <div className="bg-green-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-green-800 mb-3">Account Summary</h4>
//         {renderEditableField('account_summary', 'account_id', 'Account ID', editableData.account_summary?.account_id)}
//         {renderEditableField('account_summary', 'opening_balance', 'Opening Balance', editableData.account_summary?.opening_balance, null, 'number')}
//         {renderEditableField('account_summary', 'closing_balance', 'Closing Balance', editableData.account_summary?.closing_balance, null, 'number')}
//       </div>

//       {/* Bank Info */}
//       <div className="bg-orange-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-orange-800 mb-3">Bank Information</h4>
//         {renderEditableField('seller', 'name', 'Bank Name', editableData.seller?.name)}
//         {renderEditableField('seller', 'gstin', 'Bank GSTIN', editableData.seller?.gstin)}
//         {renderEditableField('seller', 'contact', 'Phone', editableData.seller?.contact?.phone, 'phone')}
//         {renderEditableField('seller', 'contact', 'Email', editableData.seller?.contact?.email, 'email')}
//       </div>

//       {/* Account Holder */}
//       <div className="bg-purple-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-purple-800 mb-3">Account Holder</h4>
//         {renderEditableField('buyer', 'name', 'Account Holder Name', editableData.buyer?.name)}
//         {renderEditableField('buyer', 'address', 'Address', editableData.buyer?.address)}
//       </div>

//       {/* Recent Transactions */}
//       {editableData.transactions && editableData.transactions.length > 0 && (
//         <div className="bg-gray-50 p-4 rounded-lg">
//           <h4 className="font-semibold text-gray-800 mb-3">Recent Transactions (First 5)</h4>
//           <div className="overflow-x-auto">
//             <table className="w-full text-sm">
//               <thead>
//                 <tr className="border-b border-gray-200">
//                   <th className="text-left p-2">Date</th>
//                   <th className="text-left p-2">Type</th>
//                   <th className="text-left p-2">Description</th>
//                   <th className="text-left p-2">Debit</th>
//                   <th className="text-left p-2">Credit</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {editableData.transactions.slice(0, 5).map((transaction, index) => (
//                   <tr key={index} className="border-b border-gray-100">
//                     <td className="p-2">{transaction.date}</td>
//                     <td className="p-2">{transaction.type}</td>
//                     <td className="p-2 max-w-xs truncate" title={transaction.description}>
//                       {transaction.description}
//                     </td>
//                     <td className="p-2 text-red-600">
//                       {transaction.debit_amount ? `₹${transaction.debit_amount}` : '-'}
//                     </td>
//                     <td className="p-2 text-green-600">
//                       {transaction.credit_amount ? `₹${transaction.credit_amount}` : '-'}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}
//     </div>
//   );

//   const handleReset = () => {
//     if (documentData && documentData.extracted_data) {
//       try {
//         setEditableData(JSON.parse(JSON.stringify(documentData.extracted_data)));
//       } catch (error) {
//         setEditableData({ ...documentData.extracted_data });
//       }
//       setIsEditing({});
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-lg max-w-7xl w-full max-h-[90vh] overflow-hidden">
//         {/* Header */}
//         <div className="flex items-center justify-between p-6 border-b border-gray-200">
//           <div>
//             <h2 className="text-xl font-semibold text-gray-800">
//               Verify Document Details
//             </h2>
//             <p className="text-sm text-gray-600 mt-1">
//               {documentData.filename} ({documentData.document_type})
//             </p>
//           </div>
//           <button
//             onClick={onClose}
//             className="p-2 hover:bg-gray-100 rounded-full transition-colors"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         {/* Content */}
//         <div className="flex h-[calc(90vh-140px)]">
//           {/* Document Preview - Left Side */}
//           <div className="w-1/2 p-6 border-r border-gray-200">
//             <h3 className="text-lg font-medium text-gray-800 mb-4">Document Preview</h3>
//             <div className="h-full">
//               <DocumentPreview />
//             </div>
//           </div>

//           {/* Extracted Data - Right Side */}
//           <div className="w-1/2 p-6 overflow-y-auto">
//             <div className="flex items-center justify-between mb-4">
//               <h3 className="text-lg font-medium text-gray-800">Extracted Data</h3>
//               <button
//                 onClick={handleReset}
//                 className="flex items-center px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded"
//               >
//                 <RotateCcw size={16} className="mr-1" />
//                 Reset
//               </button>
//             </div>

//             {editableData.detected_document_type === 'tax_invoice' && renderTaxInvoiceDetails()}
//             {editableData.detected_document_type === 'account_statement' && renderAccountStatementDetails()}
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="flex items-center justify-end space-x-4 p-6 border-t border-gray-200 bg-gray-50">
//           <button
//             onClick={onClose}
//             className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={() => onConfirm({ ...documentData, extracted_data: editableData })}
//             className="px-6 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors"
//           >
//             Confirm & Save
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DocumentVerificationModal;


// import React, { useState, useEffect } from 'react';
// import { X, Edit3, Save, RotateCcw, FileText, Image, FileIcon } from 'lucide-react';

// const DocumentVerificationModal = ({ 
//   isOpen, 
//   onClose, 
//   documentData, 
//   onConfirm 
// }) => {
//   const [editableData, setEditableData] = useState(null);
//   const [isEditing, setIsEditing] = useState({});
//   const [documentUrl, setDocumentUrl] = useState(null);

//   useEffect(() => {
//     if (documentData && documentData.extracted_data) {
//       // Safe deep clone with validation
//       try {
//         setEditableData(JSON.parse(JSON.stringify(documentData.extracted_data)));
//       } catch (error) {
//         console.error('Error parsing document data:', error);
//         // Fallback to direct assignment if JSON methods fail
//         setEditableData({ ...documentData.extracted_data });
//       }
      
//       // Create URL for document preview
//       if (documentData.file) {
//         const url = URL.createObjectURL(documentData.file);
//         setDocumentUrl(url);
        
//         return () => URL.revokeObjectURL(url);
//       }
//     } else {
//       // Reset state if no valid document data
//       setEditableData(null);
//       setDocumentUrl(null);
//     }
//   }, [documentData]);

//   // Early return if modal is not open or data is not ready
//   if (!isOpen || !documentData || !documentData.extracted_data || !editableData) {
//     return null;
//   }

//   const handleEdit = (section, field, subfield = null) => {
//     const key = subfield ? `${section}.${field}.${subfield}` : `${section}.${field}`;
//     setIsEditing({ ...isEditing, [key]: true });
//   };

//   const handleSave = (section, field, subfield = null) => {
//     const key = subfield ? `${section}.${field}.${subfield}` : `${section}.${field}`;
//     setIsEditing({ ...isEditing, [key]: false });
//   };

//   const handleValueChange = (section, field, value, subfield = null) => {
//     const newData = { ...editableData };
    
//     // Ensure the section exists
//     if (!newData[section]) {
//       newData[section] = {};
//     }
    
//     if (subfield) {
//       // Ensure the field exists for nested properties
//       if (!newData[section][field]) {
//         newData[section][field] = {};
//       }
//       newData[section][field][subfield] = value;
//     } else {
//       newData[section][field] = value;
//     }
//     setEditableData(newData);
//   };

//   const handleLineItemChange = (index, field, value) => {
//     const newData = { ...editableData };
//     if (!newData.line_items) newData.line_items = [];
//     if (!newData.line_items[index]) newData.line_items[index] = {};
    
//     newData.line_items[index] = { ...newData.line_items[index], [field]: value };
    
//     // Recalculate amount if quantity or rate changes
//     if (field === 'quantity' || field === 'rate_per_item') {
//       const item = newData.line_items[index];
//       item.amount = (parseFloat(item.quantity) || 0) * (parseFloat(item.rate_per_item) || 0);
//     }
    
//     setEditableData(newData);
//   };

//   const renderEditableField = (section, field, label, value, subfield = null, type = 'text') => {
//     const key = subfield ? `${section}.${field}.${subfield}` : `${section}.${field}`;
//     const isCurrentlyEditing = isEditing[key];

//     // Safe value extraction
//     let displayValue = '';
//     try {
//       if (subfield && editableData[section] && editableData[section][field]) {
//         displayValue = editableData[section][field][subfield] || '';
//       } else if (!subfield && editableData[section]) {
//         displayValue = editableData[section][field] || '';
//       } else {
//         displayValue = value || '';
//       }
//     } catch (error) {
//       console.warn(`Error accessing ${key}:`, error);
//       displayValue = value || '';
//     }

//     return (
//       <div className="flex items-center justify-between py-2 border-b border-gray-100">
//         <label className="font-medium text-gray-700 w-1/3">{label}:</label>
//         <div className="flex items-center w-2/3">
//           {isCurrentlyEditing ? (
//             <div className="flex items-center w-full">
//               <input
//                 type={type}
//                 value={displayValue}
//                 onChange={(e) => handleValueChange(section, field, e.target.value, subfield)}
//                 className="flex-1 px-2 py-1 border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//               <button
//                 onClick={() => handleSave(section, field, subfield)}
//                 className="ml-2 p-1 text-green-600 hover:bg-green-50 rounded"
//               >
//                 <Save size={16} />
//               </button>
//             </div>
//           ) : (
//             <div className="flex items-center w-full">
//               <span className="flex-1 text-gray-900">{displayValue || 'N/A'}</span>
//               <button
//                 onClick={() => handleEdit(section, field, subfield)}
//                 className="ml-2 p-1 text-blue-600 hover:bg-blue-50 rounded"
//               >
//                 <Edit3 size={16} />
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     );
//   };

//   const DocumentPreview = () => {
//     const fileType = documentData.file?.type || '';
//     const fileName = documentData.filename || documentData.file?.name || '';

//     if (fileType.includes('pdf')) {
//       return (
//         <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center">
//           <div className="text-center">
//             <FileText className="mx-auto mb-4 text-gray-400" size={48} />
//             <p className="text-gray-600 mb-2">PDF Preview</p>
//             <p className="text-sm text-gray-500">{fileName}</p>
//             {documentUrl && (
//               <iframe
//                 src={documentUrl}
//                 className="w-full h-96 mt-4 border rounded"
//                 title="PDF Preview"
//               />
//             )}
//           </div>
//         </div>
//       );
//     }

//     if (fileType.includes('image')) {
//       return (
//         <div className="w-full h-full">
//           {documentUrl ? (
//             <img
//               src={documentUrl}
//               alt="Document preview"
//               className="w-full h-full object-contain rounded-lg"
//             />
//           ) : (
//             <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center">
//               <div className="text-center">
//                 <Image className="mx-auto mb-4 text-gray-400" size={48} />
//                 <p className="text-gray-600">Image Preview</p>
//               </div>
//             </div>
//           )}
//         </div>
//       );
//     }

//     return (
//       <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center">
//         <div className="text-center">
//           <FileIcon className="mx-auto mb-4 text-gray-400" size={48} />
//           <p className="text-gray-600 mb-2">Document Preview</p>
//           <p className="text-sm text-gray-500">{fileName}</p>
//         </div>
//       </div>
//     );
//   };

//   const renderTaxInvoiceDetails = () => (
//     <div className="space-y-6">
//       {/* Document Info */}
//       <div className="bg-blue-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-blue-800 mb-3">Document Information</h4>
//         {renderEditableField('document_info', 'invoice_number', 'Invoice Number', editableData.document_info?.invoice_number)}
//         {renderEditableField('document_info', 'invoice_date', 'Invoice Date', editableData.document_info?.invoice_date, null, 'date')}
//         {renderEditableField('document_info', 'due_date', 'Due Date', editableData.document_info?.due_date, null, 'date')}
//         {renderEditableField('document_info', 'place_of_supply', 'Place of Supply', editableData.document_info?.place_of_supply)}
//       </div>

//       {/* Seller Info */}
//       <div className="bg-green-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-green-800 mb-3">Seller Information</h4>
//         {renderEditableField('seller', 'name', 'Company Name', editableData.seller?.name)}
//         {renderEditableField('seller', 'gstin', 'GSTIN', editableData.seller?.gstin)}
//         {renderEditableField('seller', 'address', 'Street', editableData.seller?.address?.street, 'street')}
//         {renderEditableField('seller', 'address', 'City', editableData.seller?.address?.city, 'city')}
//         {renderEditableField('seller', 'contact', 'Phone', editableData.seller?.contact?.phone, 'phone')}
//         {renderEditableField('seller', 'contact', 'Email', editableData.seller?.contact?.email, 'email')}
//       </div>

//       {/* Buyer Info */}
//       <div className="bg-orange-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-orange-800 mb-3">Buyer Information</h4>
//         {renderEditableField('buyer', 'name', 'Company Name', editableData.buyer?.name)}
//         {renderEditableField('buyer', 'gstin', 'GSTIN', editableData.buyer?.gstin)}
//         {renderEditableField('buyer', 'billing_address', 'Billing Address', editableData.buyer?.billing_address?.street, 'street')}
//         {renderEditableField('buyer', 'shipping_address', 'Shipping Address', editableData.buyer?.shipping_address?.street, 'street')}
//       </div>

//       {/* Line Items */}
//       {editableData.line_items && editableData.line_items.length > 0 && (
//         <div className="bg-purple-50 p-4 rounded-lg">
//           <h4 className="font-semibold text-purple-800 mb-3">Line Items</h4>
//           <div className="overflow-x-auto">
//             <table className="w-full text-sm">
//               <thead>
//                 <tr className="border-b border-purple-200">
//                   <th className="text-left p-2">Description</th>
//                   <th className="text-left p-2">Quantity</th>
//                   <th className="text-left p-2">Rate</th>
//                   <th className="text-left p-2">Amount</th>
//                   <th className="text-left p-2">Tax %</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {editableData.line_items.map((item, index) => (
//                   <tr key={index} className="border-b border-purple-100">
//                     <td className="p-2">
//                       <input
//                         type="text"
//                         value={item.description || ''}
//                         onChange={(e) => handleLineItemChange(index, 'description', e.target.value)}
//                         className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
//                       />
//                     </td>
//                     <td className="p-2">
//                       <input
//                         type="number"
//                         value={item.quantity || ''}
//                         onChange={(e) => handleLineItemChange(index, 'quantity', parseFloat(e.target.value) || 0)}
//                         className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
//                       />
//                     </td>
//                     <td className="p-2">
//                       <input
//                         type="number"
//                         value={item.rate_per_item || ''}
//                         onChange={(e) => handleLineItemChange(index, 'rate_per_item', parseFloat(e.target.value) || 0)}
//                         className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
//                       />
//                     </td>
//                     <td className="p-2">
//                       <span className="text-gray-700">₹{(item.amount || 0).toFixed(2)}</span>
//                     </td>
//                     <td className="p-2">
//                       <input
//                         type="number"
//                         value={item.tax_rate_percent || ''}
//                         onChange={(e) => handleLineItemChange(index, 'tax_rate_percent', parseFloat(e.target.value) || 0)}
//                         className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
//                       />
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}

//       {/* Totals */}
//       <div className="bg-gray-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-gray-800 mb-3">Totals</h4>
//         {renderEditableField('totals', 'subtotal', 'Subtotal', editableData.totals?.subtotal, null, 'number')}
//         {renderEditableField('totals', 'cgst_amount', 'CGST Amount', editableData.totals?.cgst_amount, null, 'number')}
//         {renderEditableField('totals', 'sgst_amount', 'SGST Amount', editableData.totals?.sgst_amount, null, 'number')}
//         {renderEditableField('totals', 'grand_total', 'Grand Total', editableData.totals?.grand_total, null, 'number')}
//       </div>
//     </div>
//   );

//   const renderAccountStatementDetails = () => (
//     <div className="space-y-6">
//       {/* Document Info */}
//       <div className="bg-blue-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-blue-800 mb-3">Statement Information</h4>
//         {renderEditableField('document_info', 'statement_period_start', 'Period Start', editableData.document_info?.statement_period_start, null, 'date')}
//         {renderEditableField('document_info', 'statement_period_end', 'Period End', editableData.document_info?.statement_period_end, null, 'date')}
//         {renderEditableField('document_info', 'currency', 'Currency', editableData.document_info?.currency)}
//       </div>

//       {/* Account Summary */}
//       <div className="bg-green-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-green-800 mb-3">Account Summary</h4>
//         {renderEditableField('account_summary', 'account_id', 'Account ID', editableData.account_summary?.account_id)}
//         {renderEditableField('account_summary', 'opening_balance', 'Opening Balance', editableData.account_summary?.opening_balance, null, 'number')}
//         {renderEditableField('account_summary', 'closing_balance', 'Closing Balance', editableData.account_summary?.closing_balance, null, 'number')}
//       </div>

//       {/* Bank Info */}
//       <div className="bg-orange-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-orange-800 mb-3">Bank Information</h4>
//         {renderEditableField('seller', 'name', 'Bank Name', editableData.seller?.name)}
//         {renderEditableField('seller', 'gstin', 'Bank GSTIN', editableData.seller?.gstin)}
//         {renderEditableField('seller', 'contact', 'Phone', editableData.seller?.contact?.phone, 'phone')}
//         {renderEditableField('seller', 'contact', 'Email', editableData.seller?.contact?.email, 'email')}
//       </div>

//       {/* Account Holder */}
//       <div className="bg-purple-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-purple-800 mb-3">Account Holder</h4>
//         {renderEditableField('buyer', 'name', 'Account Holder Name', editableData.buyer?.name)}
//         {renderEditableField('buyer', 'address', 'Address', editableData.buyer?.address)}
//       </div>

//       {/* Recent Transactions */}
//       {editableData.transactions && editableData.transactions.length > 0 && (
//         <div className="bg-gray-50 p-4 rounded-lg">
//           <h4 className="font-semibold text-gray-800 mb-3">Recent Transactions (First 5)</h4>
//           <div className="overflow-x-auto">
//             <table className="w-full text-sm">
//               <thead>
//                 <tr className="border-b border-gray-200">
//                   <th className="text-left p-2">Date</th>
//                   <th className="text-left p-2">Type</th>
//                   <th className="text-left p-2">Description</th>
//                   <th className="text-left p-2">Debit</th>
//                   <th className="text-left p-2">Credit</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {editableData.transactions.slice(0, 5).map((transaction, index) => (
//                   <tr key={index} className="border-b border-gray-100">
//                     <td className="p-2">{transaction.date}</td>
//                     <td className="p-2">{transaction.type}</td>
//                     <td className="p-2 max-w-xs truncate" title={transaction.description}>
//                       {transaction.description}
//                     </td>
//                     <td className="p-2 text-red-600">
//                       {transaction.debit_amount ? `₹${transaction.debit_amount}` : '-'}
//                     </td>
//                     <td className="p-2 text-green-600">
//                       {transaction.credit_amount ? `₹${transaction.credit_amount}` : '-'}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}
//     </div>
//   );

//   const handleReset = () => {
//     if (documentData && documentData.extracted_data) {
//       try {
//         setEditableData(JSON.parse(JSON.stringify(documentData.extracted_data)));
//       } catch (error) {
//         setEditableData({ ...documentData.extracted_data });
//       }
//       setIsEditing({});
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-lg max-w-7xl w-full max-h-[90vh] overflow-hidden">
//         {/* Header */}
//         <div className="flex items-center justify-between p-6 border-b border-gray-200">
//           <div>
//             <h2 className="text-xl font-semibold text-gray-800">
//               Verify Document Details
//             </h2>
//             <p className="text-sm text-gray-600 mt-1">
//               {documentData.filename} ({documentData.document_type})
//             </p>
//           </div>
//           <button
//             onClick={onClose}
//             className="p-2 hover:bg-gray-100 rounded-full transition-colors"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         {/* Content */}
//         <div className="flex h-[calc(90vh-140px)]">
//           {/* Document Preview - Left Side */}
//           <div className="w-1/2 p-6 border-r border-gray-200">
//             <h3 className="text-lg font-medium text-gray-800 mb-4">Document Preview</h3>
//             <div className="h-full">
//               <DocumentPreview />
//             </div>
//           </div>

//           {/* Extracted Data - Right Side */}
//           <div className="w-1/2 p-6 overflow-y-auto">
//             <div className="flex items-center justify-between mb-4">
//               <h3 className="text-lg font-medium text-gray-800">Extracted Data</h3>
//               <button
//                 onClick={handleReset}
//                 className="flex items-center px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded"
//               >
//                 <RotateCcw size={16} className="mr-1" />
//                 Reset
//               </button>
//             </div>

//             {editableData.detected_document_type === 'tax_invoice' && renderTaxInvoiceDetails()}
//             {editableData.detected_document_type === 'account_statement' && renderAccountStatementDetails()}
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="flex items-center justify-end space-x-4 p-6 border-t border-gray-200 bg-gray-50">
//           <button
//             onClick={onClose}
//             className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={() => onConfirm({ ...documentData, extracted_data: editableData })}
//             className="px-6 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors"
//           >
//             Confirm & Save
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DocumentVerificationModal;


// import React, { useState, useEffect } from 'react';
// import { X, Edit3, Save, RotateCcw, FileText, Image, FileIcon } from 'lucide-react';

// const DocumentVerificationModal = ({ 
//   isOpen, 
//   onClose, 
//   documentData, 
//   onConfirm 
// }) => {
//   const [editableData, setEditableData] = useState(null);
//   const [isEditing, setIsEditing] = useState({});
//   const [documentUrl, setDocumentUrl] = useState(null);

//   useEffect(() => {
//     // Cleanup function for URL
//     return () => {
//       if (documentUrl) {
//         URL.revokeObjectURL(documentUrl);
//       }
//     };
//   }, [documentUrl]);

//   useEffect(() => {
//     if (documentData && documentData.extracted_data) {
//       // Safe deep clone with validation
//       try {
//         setEditableData(JSON.parse(JSON.stringify(documentData.extracted_data)));
//       } catch (error) {
//         console.error('Error parsing document data:', error);
//         // Fallback to direct assignment if JSON methods fail
//         setEditableData({ ...documentData.extracted_data });
//       }
      
//       // Create URL for document preview with proper validation
//       if (documentData.file && documentData.file instanceof File) {
//         try {
//           const url = URL.createObjectURL(documentData.file);
//           setDocumentUrl(url);
//         } catch (error) {
//           console.error('Error creating object URL:', error);
//           setDocumentUrl(null);
//         }
//       } else {
//         console.warn('Document file is not a valid File object:', documentData.file);
//         setDocumentUrl(null);
//       }
//     } else {
//       // Reset state if no valid document data
//       setEditableData(null);
//       setDocumentUrl(null);
//     }
//   }, [documentData]);

//   // Early return if modal is not open or data is not ready
//   if (!isOpen || !documentData || !documentData.extracted_data || !editableData) {
//     return null;
//   }

//   const handleEdit = (section, field, subfield = null) => {
//     const key = subfield ? `${section}.${field}.${subfield}` : `${section}.${field}`;
//     setIsEditing({ ...isEditing, [key]: true });
//   };

//   const handleSave = (section, field, subfield = null) => {
//     const key = subfield ? `${section}.${field}.${subfield}` : `${section}.${field}`;
//     setIsEditing({ ...isEditing, [key]: false });
//   };

//   const handleValueChange = (section, field, value, subfield = null) => {
//     const newData = { ...editableData };
    
//     // Ensure the section exists
//     if (!newData[section]) {
//       newData[section] = {};
//     }
    
//     if (subfield) {
//       // Ensure the field exists for nested properties
//       if (!newData[section][field]) {
//         newData[section][field] = {};
//       }
//       newData[section][field][subfield] = value;
//     } else {
//       newData[section][field] = value;
//     }
//     setEditableData(newData);
//   };

//   const handleLineItemChange = (index, field, value) => {
//     const newData = { ...editableData };
//     if (!newData.line_items) newData.line_items = [];
//     if (!newData.line_items[index]) newData.line_items[index] = {};
    
//     newData.line_items[index] = { ...newData.line_items[index], [field]: value };
    
//     // Recalculate amount if quantity or rate changes
//     if (field === 'quantity' || field === 'rate_per_item') {
//       const item = newData.line_items[index];
//       item.amount = (parseFloat(item.quantity) || 0) * (parseFloat(item.rate_per_item) || 0);
//     }
    
//     setEditableData(newData);
//   };

//   const renderEditableField = (section, field, label, value, subfield = null, type = 'text') => {
//     const key = subfield ? `${section}.${field}.${subfield}` : `${section}.${field}`;
//     const isCurrentlyEditing = isEditing[key];

//     // Safe value extraction
//     let displayValue = '';
//     try {
//       if (subfield && editableData[section] && editableData[section][field]) {
//         displayValue = editableData[section][field][subfield] || '';
//       } else if (!subfield && editableData[section]) {
//         displayValue = editableData[section][field] || '';
//       } else {
//         displayValue = value || '';
//       }
//     } catch (error) {
//       console.warn(`Error accessing ${key}:`, error);
//       displayValue = value || '';
//     }

//     return (
//       <div className="flex items-center justify-between py-2 border-b border-gray-100">
//         <label className="font-medium text-gray-700 w-1/3">{label}:</label>
//         <div className="flex items-center w-2/3">
//           {isCurrentlyEditing ? (
//             <div className="flex items-center w-full">
//               <input
//                 type={type}
//                 value={displayValue}
//                 onChange={(e) => handleValueChange(section, field, e.target.value, subfield)}
//                 className="flex-1 px-2 py-1 border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//               <button
//                 onClick={() => handleSave(section, field, subfield)}
//                 className="ml-2 p-1 text-green-600 hover:bg-green-50 rounded"
//               >
//                 <Save size={16} />
//               </button>
//             </div>
//           ) : (
//             <div className="flex items-center w-full">
//               <span className="flex-1 text-gray-900">{displayValue || 'N/A'}</span>
//               <button
//                 onClick={() => handleEdit(section, field, subfield)}
//                 className="ml-2 p-1 text-blue-600 hover:bg-blue-50 rounded"
//               >
//                 <Edit3 size={16} />
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     );
//   };

//   const DocumentPreview = () => {
//     const fileType = documentData.file?.type || '';
//     const fileName = documentData.filename || documentData.file?.name || '';
    
//     // Check if we have a valid file
//     const hasValidFile = documentData.file instanceof File;

//     if (!hasValidFile) {
//       return (
//         <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center">
//           <div className="text-center">
//             <FileIcon className="mx-auto mb-4 text-gray-400" size={48} />
//             <p className="text-gray-600 mb-2">Document Preview Not Available</p>
//             <p className="text-sm text-gray-500">{fileName}</p>
//             <p className="text-xs text-red-500 mt-2">File object not found</p>
//           </div>
//         </div>
//       );
//     }

//     if (fileType.includes('pdf')) {
//       return (
//         <div className="w-full h-full bg-gray-100 rounded-lg">
//           <div className="text-center p-4">
//             <FileText className="mx-auto mb-4 text-gray-400" size={48} />
//             <p className="text-gray-600 mb-2">PDF Preview</p>
//             <p className="text-sm text-gray-500 mb-4">{fileName}</p>
//             {documentUrl ? (
//               <iframe
//                 src={documentUrl}
//                 className="w-full h-96 border rounded"
//                 title="PDF Preview"
//                 onError={() => {
//                   console.error('Error loading PDF in iframe');
//                 }}
//               />
//             ) : (
//               <div className="w-full h-96 border rounded bg-gray-50 flex items-center justify-center">
//                 <p className="text-gray-500">PDF preview not available</p>
//               </div>
//             )}
//           </div>
//         </div>
//       );
//     }

//     if (fileType.includes('image')) {
//       return (
//         <div className="w-full h-full">
//           {documentUrl ? (
//             <img
//               src={documentUrl}
//               alt="Document preview"
//               className="w-full h-full object-contain rounded-lg"
//               onError={() => {
//                 console.error('Error loading image');
//               }}
//             />
//           ) : (
//             <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center">
//               <div className="text-center">
//                 <Image className="mx-auto mb-4 text-gray-400" size={48} />
//                 <p className="text-gray-600">Image preview not available</p>
//                 <p className="text-sm text-gray-500">{fileName}</p>
//               </div>
//             </div>
//           )}
//         </div>
//       );
//     }

//     return (
//       <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center">
//         <div className="text-center">
//           <FileIcon className="mx-auto mb-4 text-gray-400" size={48} />
//           <p className="text-gray-600 mb-2">Document Preview</p>
//           <p className="text-sm text-gray-500">{fileName}</p>
//           <p className="text-xs text-gray-400 mt-2">File type: {fileType || 'Unknown'}</p>
//         </div>
//       </div>
//     );
//   };

//   const renderTaxInvoiceDetails = () => (
//     <div className="space-y-6">
//       {/* Document Info */}
//       <div className="bg-blue-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-blue-800 mb-3">Document Information</h4>
//         {renderEditableField('document_info', 'invoice_number', 'Invoice Number', editableData.document_info?.invoice_number)}
//         {renderEditableField('document_info', 'invoice_date', 'Invoice Date', editableData.document_info?.invoice_date, null, 'date')}
//         {renderEditableField('document_info', 'due_date', 'Due Date', editableData.document_info?.due_date, null, 'date')}
//         {renderEditableField('document_info', 'place_of_supply', 'Place of Supply', editableData.document_info?.place_of_supply)}
//       </div>

//       {/* Seller Info */}
//       <div className="bg-green-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-green-800 mb-3">Seller Information</h4>
//         {renderEditableField('seller', 'name', 'Company Name', editableData.seller?.name)}
//         {renderEditableField('seller', 'gstin', 'GSTIN', editableData.seller?.gstin)}
//         {renderEditableField('seller', 'address', 'Street', editableData.seller?.address?.street, 'street')}
//         {renderEditableField('seller', 'address', 'City', editableData.seller?.address?.city, 'city')}
//         {renderEditableField('seller', 'contact', 'Phone', editableData.seller?.contact?.phone, 'phone')}
//         {renderEditableField('seller', 'contact', 'Email', editableData.seller?.contact?.email, 'email')}
//       </div>

//       {/* Buyer Info */}
//       <div className="bg-orange-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-orange-800 mb-3">Buyer Information</h4>
//         {renderEditableField('buyer', 'name', 'Company Name', editableData.buyer?.name)}
//         {renderEditableField('buyer', 'gstin', 'GSTIN', editableData.buyer?.gstin)}
//         {renderEditableField('buyer', 'billing_address', 'Billing Address', editableData.buyer?.billing_address?.street, 'street')}
//         {renderEditableField('buyer', 'shipping_address', 'Shipping Address', editableData.buyer?.shipping_address?.street, 'street')}
//       </div>

//       {/* Line Items */}
//       {editableData.line_items && editableData.line_items.length > 0 && (
//         <div className="bg-purple-50 p-4 rounded-lg">
//           <h4 className="font-semibold text-purple-800 mb-3">Line Items</h4>
//           <div className="overflow-x-auto">
//             <table className="w-full text-sm">
//               <thead>
//                 <tr className="border-b border-purple-200">
//                   <th className="text-left p-2">Description</th>
//                   <th className="text-left p-2">Quantity</th>
//                   <th className="text-left p-2">Rate</th>
//                   <th className="text-left p-2">Amount</th>
//                   <th className="text-left p-2">Tax %</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {editableData.line_items.map((item, index) => (
//                   <tr key={index} className="border-b border-purple-100">
//                     <td className="p-2">
//                       <input
//                         type="text"
//                         value={item.description || ''}
//                         onChange={(e) => handleLineItemChange(index, 'description', e.target.value)}
//                         className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
//                       />
//                     </td>
//                     <td className="p-2">
//                       <input
//                         type="number"
//                         value={item.quantity || ''}
//                         onChange={(e) => handleLineItemChange(index, 'quantity', parseFloat(e.target.value) || 0)}
//                         className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
//                       />
//                     </td>
//                     <td className="p-2">
//                       <input
//                         type="number"
//                         value={item.rate_per_item || ''}
//                         onChange={(e) => handleLineItemChange(index, 'rate_per_item', parseFloat(e.target.value) || 0)}
//                         className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
//                       />
//                     </td>
//                     <td className="p-2">
//                       <span className="text-gray-700">₹{(item.amount || 0).toFixed(2)}</span>
//                     </td>
//                     <td className="p-2">
//                       <input
//                         type="number"
//                         value={item.tax_rate_percent || ''}
//                         onChange={(e) => handleLineItemChange(index, 'tax_rate_percent', parseFloat(e.target.value) || 0)}
//                         className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
//                       />
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}

//       {/* Totals */}
//       <div className="bg-gray-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-gray-800 mb-3">Totals</h4>
//         {renderEditableField('totals', 'subtotal', 'Subtotal', editableData.totals?.subtotal, null, 'number')}
//         {renderEditableField('totals', 'cgst_amount', 'CGST Amount', editableData.totals?.cgst_amount, null, 'number')}
//         {renderEditableField('totals', 'sgst_amount', 'SGST Amount', editableData.totals?.sgst_amount, null, 'number')}
//         {renderEditableField('totals', 'grand_total', 'Grand Total', editableData.totals?.grand_total, null, 'number')}
//       </div>
//     </div>
//   );

//   const renderAccountStatementDetails = () => (
//     <div className="space-y-6">
//       {/* Document Info */}
//       <div className="bg-blue-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-blue-800 mb-3">Statement Information</h4>
//         {renderEditableField('document_info', 'statement_period_start', 'Period Start', editableData.document_info?.statement_period_start, null, 'date')}
//         {renderEditableField('document_info', 'statement_period_end', 'Period End', editableData.document_info?.statement_period_end, null, 'date')}
//         {renderEditableField('document_info', 'currency', 'Currency', editableData.document_info?.currency)}
//       </div>

//       {/* Account Summary */}
//       <div className="bg-green-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-green-800 mb-3">Account Summary</h4>
//         {renderEditableField('account_summary', 'account_id', 'Account ID', editableData.account_summary?.account_id)}
//         {renderEditableField('account_summary', 'opening_balance', 'Opening Balance', editableData.account_summary?.opening_balance, null, 'number')}
//         {renderEditableField('account_summary', 'closing_balance', 'Closing Balance', editableData.account_summary?.closing_balance, null, 'number')}
//       </div>

//       {/* Bank Info */}
//       <div className="bg-orange-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-orange-800 mb-3">Bank Information</h4>
//         {renderEditableField('seller', 'name', 'Bank Name', editableData.seller?.name)}
//         {renderEditableField('seller', 'gstin', 'Bank GSTIN', editableData.seller?.gstin)}
//         {renderEditableField('seller', 'contact', 'Phone', editableData.seller?.contact?.phone, 'phone')}
//         {renderEditableField('seller', 'contact', 'Email', editableData.seller?.contact?.email, 'email')}
//       </div>

//       {/* Account Holder */}
//       <div className="bg-purple-50 p-4 rounded-lg">
//         <h4 className="font-semibold text-purple-800 mb-3">Account Holder</h4>
//         {renderEditableField('buyer', 'name', 'Account Holder Name', editableData.buyer?.name)}
//         {renderEditableField('buyer', 'address', 'Address', editableData.buyer?.address)}
//       </div>

//       {/* Recent Transactions */}
//       {editableData.transactions && editableData.transactions.length > 0 && (
//         <div className="bg-gray-50 p-4 rounded-lg">
//           <h4 className="font-semibold text-gray-800 mb-3">Recent Transactions (First 5)</h4>
//           <div className="overflow-x-auto">
//             <table className="w-full text-sm">
//               <thead>
//                 <tr className="border-b border-gray-200">
//                   <th className="text-left p-2">Date</th>
//                   <th className="text-left p-2">Type</th>
//                   <th className="text-left p-2">Description</th>
//                   <th className="text-left p-2">Debit</th>
//                   <th className="text-left p-2">Credit</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {editableData.transactions.slice(0, 5).map((transaction, index) => (
//                   <tr key={index} className="border-b border-gray-100">
//                     <td className="p-2">{transaction.date}</td>
//                     <td className="p-2">{transaction.type}</td>
//                     <td className="p-2 max-w-xs truncate" title={transaction.description}>
//                       {transaction.description}
//                     </td>
//                     <td className="p-2 text-red-600">
//                       {transaction.debit_amount ? `₹${transaction.debit_amount}` : '-'}
//                     </td>
//                     <td className="p-2 text-green-600">
//                       {transaction.credit_amount ? `₹${transaction.credit_amount}` : '-'}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}
//     </div>
//   );

//   const handleReset = () => {
//     if (documentData && documentData.extracted_data) {
//       try {
//         setEditableData(JSON.parse(JSON.stringify(documentData.extracted_data)));
//       } catch (error) {
//         setEditableData({ ...documentData.extracted_data });
//       }
//       setIsEditing({});
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-lg max-w-7xl w-full max-h-[90vh] overflow-hidden">
//         {/* Header */}
//         <div className="flex items-center justify-between p-6 border-b border-gray-200">
//           <div>
//             <h2 className="text-xl font-semibold text-gray-800">
//               Verify Document Details
//             </h2>
//             <p className="text-sm text-gray-600 mt-1">
//               {documentData.filename} ({documentData.document_type})
//             </p>
//             {/* Debug info for file object */}
//             <p className="text-xs text-gray-400 mt-1">
//               File object: {documentData.file instanceof File ? 'Valid' : 'Invalid'} | 
//               Type: {documentData.file?.type || 'Unknown'}
//             </p>
//           </div>
//           <button
//             onClick={onClose}
//             className="p-2 hover:bg-gray-100 rounded-full transition-colors"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         {/* Content */}
//         <div className="flex h-[calc(90vh-140px)]">
//           {/* Document Preview - Left Side */}
//           <div className="w-1/2 p-6 border-r border-gray-200">
//             <h3 className="text-lg font-medium text-gray-800 mb-4">Document Preview</h3>
//             <div className="h-full">
//               <DocumentPreview />
//             </div>
//           </div>

//           {/* Extracted Data - Right Side */}
//           <div className="w-1/2 p-6 overflow-y-auto">
//             <div className="flex items-center justify-between mb-4">
//               <h3 className="text-lg font-medium text-gray-800">Extracted Data</h3>
//               <button
//                 onClick={handleReset}
//                 className="flex items-center px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded"
//               >
//                 <RotateCcw size={16} className="mr-1" />
//                 Reset
//               </button>
//             </div>

//             {editableData.detected_document_type === 'tax_invoice' && renderTaxInvoiceDetails()}
//             {editableData.detected_document_type === 'account_statement' && renderAccountStatementDetails()}
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="flex items-center justify-end space-x-4 p-6 border-t border-gray-200 bg-gray-50">
//           <button
//             onClick={onClose}
//             className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={() => onConfirm({ ...documentData, extracted_data: editableData })}
//             className="px-6 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors"
//           >
//             Confirm & Save
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DocumentVerificationModal;


import React, { useState, useEffect } from 'react';
import { X, Edit3, Save, RotateCcw, FileText, Image, FileIcon, CheckCircle, ArrowRight } from 'lucide-react';

const DocumentVerificationModal = ({ 
  isOpen, 
  onClose, 
  documentData, 
  onConfirm 
}) => {
  const [editableData, setEditableData] = useState(null);
  const [isEditing, setIsEditing] = useState({});
  const [documentUrl, setDocumentUrl] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Cleanup function for URL
    return () => {
      if (documentUrl) {
        URL.revokeObjectURL(documentUrl);
      }
    };
  }, [documentUrl]);

  useEffect(() => {
    if (documentData && documentData.extracted_data) {
      // Safe deep clone with validation
      try {
        setEditableData(JSON.parse(JSON.stringify(documentData.extracted_data)));
      } catch (error) {
        console.error('Error parsing document data:', error);
        setEditableData({ ...documentData.extracted_data });
      }
      
      // Create URL for document preview with proper validation
      if (documentData.file && documentData.file instanceof File) {
        try {
          const url = URL.createObjectURL(documentData.file);
          setDocumentUrl(url);
        } catch (error) {
          console.error('Error creating object URL:', error);
          setDocumentUrl(null);
        }
      } else {
        setDocumentUrl(null);
      }
    } else {
      setEditableData(null);
      setDocumentUrl(null);
    }
  }, [documentData]);

  // Early return if modal is not open or data is not ready
  if (!isOpen || !documentData || !documentData.extracted_data || !editableData) {
    return null;
  }

  const handleEdit = (section, field, subfield = null) => {
    const key = subfield ? `${section}.${field}.${subfield}` : `${section}.${field}`;
    setIsEditing({ ...isEditing, [key]: true });
  };

  const handleSave = (section, field, subfield = null) => {
    const key = subfield ? `${section}.${field}.${subfield}` : `${section}.${field}`;
    setIsEditing({ ...isEditing, [key]: false });
  };

  const handleValueChange = (section, field, value, subfield = null) => {
    const newData = { ...editableData };
    
    if (!newData[section]) {
      newData[section] = {};
    }
    
    if (subfield) {
      if (!newData[section][field]) {
        newData[section][field] = {};
      }
      newData[section][field][subfield] = value;
    } else {
      newData[section][field] = value;
    }
    setEditableData(newData);
  };

  const handleLineItemChange = (index, field, value) => {
    const newData = { ...editableData };
    if (!newData.line_items) newData.line_items = [];
    if (!newData.line_items[index]) newData.line_items[index] = {};
    
    newData.line_items[index] = { ...newData.line_items[index], [field]: value };
    
    // Recalculate amount if quantity or rate changes
    if (field === 'quantity' || field === 'rate_per_item') {
      const item = newData.line_items[index];
      item.amount = (parseFloat(item.quantity) || 0) * (parseFloat(item.rate_per_item) || 0);
    }
    
    setEditableData(newData);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const verifiedDocument = { 
        ...documentData, 
        extracted_data: editableData 
      };
      
      // Small delay for user feedback
      await new Promise(resolve => setTimeout(resolve, 500));
      
      onConfirm(verifiedDocument);
    } catch (error) {
      console.error('Error submitting document:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderEditableField = (section, field, label, value, subfield = null, type = 'text') => {
    const key = subfield ? `${section}.${field}.${subfield}` : `${section}.${field}`;
    const isCurrentlyEditing = isEditing[key];

    let displayValue = '';
    try {
      if (subfield && editableData[section] && editableData[section][field]) {
        displayValue = editableData[section][field][subfield] || '';
      } else if (!subfield && editableData[section]) {
        displayValue = editableData[section][field] || '';
      } else {
        displayValue = value || '';
      }
    } catch (error) {
      displayValue = value || '';
    }

    return (
      <div className="flex items-center justify-between py-2 border-b border-gray-100">
        <label className="font-medium text-gray-700 w-1/3">{label}:</label>
        <div className="flex items-center w-2/3">
          {isCurrentlyEditing ? (
            <div className="flex items-center w-full">
              <input
                type={type}
                value={displayValue}
                onChange={(e) => handleValueChange(section, field, e.target.value, subfield)}
                className="flex-1 px-2 py-1 border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
              <button
                onClick={() => handleSave(section, field, subfield)}
                className="ml-2 p-1 text-green-600 hover:bg-green-50 rounded"
              >
                <Save size={16} />
              </button>
            </div>
          ) : (
            <div className="flex items-center w-full">
              <span className="flex-1 text-gray-900">{displayValue || 'N/A'}</span>
              <button
                onClick={() => handleEdit(section, field, subfield)}
                className="ml-2 p-1 text-blue-600 hover:bg-blue-50 rounded"
              >
                <Edit3 size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const DocumentPreview = () => {
    const fileType = documentData.file?.type || '';
    const fileName = documentData.filename || documentData.file?.name || '';
    const hasValidFile = documentData.file instanceof File;

    if (!hasValidFile) {
      return (
        <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <FileIcon className="mx-auto mb-4 text-gray-400" size={48} />
            <p className="text-gray-600 mb-2">Document Preview Not Available</p>
            <p className="text-sm text-gray-500">{fileName}</p>
          </div>
        </div>
      );
    }

    if (fileType.includes('pdf')) {
      return (
        <div className="w-full h-full bg-gray-50 rounded-lg">
          <div className="p-4 border-b border-gray-200 bg-white rounded-t-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <FileText className="mr-2 text-red-500" size={20} />
                <span className="text-sm font-medium text-gray-700">{fileName}</span>
              </div>
              <span className="text-xs text-gray-500">PDF Document</span>
            </div>
          </div>
          
          {documentUrl ? (
            <div className="h-full p-4">
              <iframe
                src={`${documentUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                className="w-full h-full border-0 rounded"
                title="PDF Preview"
                style={{ minHeight: '500px' }}
                onLoad={() => console.log('PDF loaded successfully')}
                onError={(e) => {
                  console.error('Error loading PDF:', e);
                }}
              />
            </div>
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <FileText className="mx-auto mb-4 text-gray-400" size={48} />
                <p className="text-gray-600">PDF preview loading...</p>
              </div>
            </div>
          )}
        </div>
      );
    }

    if (fileType.includes('image')) {
      return (
        <div className="w-full h-full bg-white rounded-lg">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Image className="mr-2 text-blue-500" size={20} />
                <span className="text-sm font-medium text-gray-700">{fileName}</span>
              </div>
              <span className="text-xs text-gray-500">Image</span>
            </div>
          </div>
          
          {documentUrl ? (
            <div className="p-4 h-full">
              <img
                src={documentUrl}
                alt="Document preview"
                className="w-full h-full object-contain rounded"
                onLoad={() => console.log('Image loaded successfully')}
                onError={(e) => {
                  console.error('Error loading image:', e);
                }}
              />
            </div>
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <Image className="mx-auto mb-4 text-gray-400" size={48} />
                <p className="text-gray-600">Image preview loading...</p>
              </div>
            </div>
          )}
        </div>
      );
    }

    return (
      <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center">
        <div className="text-center">
          <FileIcon className="mx-auto mb-4 text-gray-400" size={48} />
          <p className="text-gray-600 mb-2">Document Preview</p>
          <p className="text-sm text-gray-500">{fileName}</p>
          <p className="text-xs text-gray-400 mt-2">File type: {fileType || 'Unknown'}</p>
        </div>
      </div>
    );
  };

  const renderTaxInvoiceDetails = () => (
    <div className="space-y-6">
      {/* Document Info */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <h4 className="font-semibold text-blue-800 mb-3">Document Information</h4>
        {renderEditableField('document_info', 'invoice_number', 'Invoice Number', editableData.document_info?.invoice_number)}
        {renderEditableField('document_info', 'invoice_date', 'Invoice Date', editableData.document_info?.invoice_date)}
        {renderEditableField('document_info', 'due_date', 'Due Date', editableData.document_info?.due_date)}
        {renderEditableField('document_info', 'place_of_supply', 'Place of Supply', editableData.document_info?.place_of_supply)}
      </div>

      {/* Seller Info */}
      <div className="bg-green-50 p-4 rounded-lg">
        <h4 className="font-semibold text-green-800 mb-3">Seller Information</h4>
        {renderEditableField('seller', 'name', 'Company Name', editableData.seller?.name)}
        {renderEditableField('seller', 'gstin', 'GSTIN', editableData.seller?.gstin)}
        {renderEditableField('seller', 'address', 'Street', editableData.seller?.address?.street, 'street')}
        {renderEditableField('seller', 'address', 'City', editableData.seller?.address?.city, 'city')}
        {renderEditableField('seller', 'contact', 'Phone', editableData.seller?.contact?.phone, 'phone')}
        {renderEditableField('seller', 'contact', 'Email', editableData.seller?.contact?.email, 'email')}
      </div>

      {/* Buyer Info */}
      <div className="bg-orange-50 p-4 rounded-lg">
        <h4 className="font-semibold text-orange-800 mb-3">Buyer Information</h4>
        {renderEditableField('buyer', 'name', 'Company Name', editableData.buyer?.name)}
        {renderEditableField('buyer', 'gstin', 'GSTIN', editableData.buyer?.gstin)}
        {renderEditableField('buyer', 'billing_address', 'Billing Address', editableData.buyer?.billing_address?.street, 'street')}
        {renderEditableField('buyer', 'shipping_address', 'Shipping Address', editableData.buyer?.shipping_address?.street, 'street')}
      </div>

      {/* Line Items */}
      {editableData.line_items && editableData.line_items.length > 0 && (
        <div className="bg-purple-50 p-4 rounded-lg">
          <h4 className="font-semibold text-purple-800 mb-3">Line Items</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-purple-200">
                  <th className="text-left p-2">Description</th>
                  <th className="text-left p-2">Qty</th>
                  <th className="text-left p-2">Rate</th>
                  <th className="text-left p-2">Amount</th>
                  <th className="text-left p-2">Tax %</th>
                </tr>
              </thead>
              <tbody>
                {editableData.line_items.map((item, index) => (
                  <tr key={index} className="border-b border-purple-100">
                    <td className="p-2">
                      <input
                        type="text"
                        value={item.description || ''}
                        onChange={(e) => handleLineItemChange(index, 'description', e.target.value)}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-xs focus:ring-1 focus:ring-purple-400"
                      />
                    </td>
                    <td className="p-2">
                      <input
                        type="number"
                        value={item.quantity || ''}
                        onChange={(e) => handleLineItemChange(index, 'quantity', parseFloat(e.target.value) || 0)}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-xs focus:ring-1 focus:ring-purple-400"
                      />
                    </td>
                    <td className="p-2">
                      <input
                        type="number"
                        value={item.rate_per_item || ''}
                        onChange={(e) => handleLineItemChange(index, 'rate_per_item', parseFloat(e.target.value) || 0)}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-xs focus:ring-1 focus:ring-purple-400"
                      />
                    </td>
                    <td className="p-2">
                      <span className="text-gray-700 font-medium">₹{(item.amount || 0).toFixed(2)}</span>
                    </td>
                    <td className="p-2">
                      <input
                        type="number"
                        value={item.tax_rate_percent || ''}
                        onChange={(e) => handleLineItemChange(index, 'tax_rate_percent', parseFloat(e.target.value) || 0)}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-xs focus:ring-1 focus:ring-purple-400"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Totals */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h4 className="font-semibold text-gray-800 mb-3">Totals</h4>
        {renderEditableField('totals', 'subtotal', 'Subtotal', editableData.totals?.subtotal, null, 'number')}
        {renderEditableField('totals', 'cgst_amount', 'CGST Amount', editableData.totals?.cgst_amount, null, 'number')}
        {renderEditableField('totals', 'sgst_amount', 'SGST Amount', editableData.totals?.sgst_amount, null, 'number')}
        {renderEditableField('totals', 'grand_total', 'Grand Total', editableData.totals?.grand_total, null, 'number')}
      </div>
    </div>
  );

  const renderAccountStatementDetails = () => (
    <div className="space-y-6">
      {/* Document Info */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <h4 className="font-semibold text-blue-800 mb-3">Statement Information</h4>
        {renderEditableField('document_info', 'statement_period_start', 'Period Start', editableData.document_info?.statement_period_start)}
        {renderEditableField('document_info', 'statement_period_end', 'Period End', editableData.document_info?.statement_period_end)}
        {renderEditableField('document_info', 'currency', 'Currency', editableData.document_info?.currency)}
      </div>

      {/* Account Summary */}
      <div className="bg-green-50 p-4 rounded-lg">
        <h4 className="font-semibold text-green-800 mb-3">Account Summary</h4>
        {renderEditableField('account_summary', 'account_id', 'Account ID', editableData.account_summary?.account_id)}
        {renderEditableField('account_summary', 'opening_balance', 'Opening Balance', editableData.account_summary?.opening_balance, null, 'number')}
        {renderEditableField('account_summary', 'closing_balance', 'Closing Balance', editableData.account_summary?.closing_balance, null, 'number')}
      </div>

      {/* Bank Info */}
      <div className="bg-orange-50 p-4 rounded-lg">
        <h4 className="font-semibold text-orange-800 mb-3">Bank Information</h4>
        {renderEditableField('seller', 'name', 'Bank Name', editableData.seller?.name)}
        {renderEditableField('seller', 'gstin', 'Bank GSTIN', editableData.seller?.gstin)}
        {renderEditableField('seller', 'contact', 'Phone', editableData.seller?.contact?.phone, 'phone')}
        {renderEditableField('seller', 'contact', 'Email', editableData.seller?.contact?.email, 'email')}
      </div>

      {/* Account Holder */}
      <div className="bg-purple-50 p-4 rounded-lg">
        <h4 className="font-semibold text-purple-800 mb-3">Account Holder</h4>
        {renderEditableField('buyer', 'name', 'Account Holder Name', editableData.buyer?.name)}
        {renderEditableField('buyer', 'address', 'Address', editableData.buyer?.address)}
      </div>

      {/* Recent Transactions */}
      {editableData.transactions && editableData.transactions.length > 0 && (
        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="font-semibold text-gray-800 mb-3">Recent Transactions (First 5)</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left p-2">Date</th>
                  <th className="text-left p-2">Type</th>
                  <th className="text-left p-2">Description</th>
                  <th className="text-left p-2">Debit</th>
                  <th className="text-left p-2">Credit</th>
                </tr>
              </thead>
              <tbody>
                {editableData.transactions.slice(0, 5).map((transaction, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="p-2">{transaction.date}</td>
                    <td className="p-2">{transaction.type}</td>
                    <td className="p-2 max-w-xs truncate" title={transaction.description}>
                      {transaction.description}
                    </td>
                    <td className="p-2 text-red-600">
                      {transaction.debit_amount ? `₹${transaction.debit_amount}` : '-'}
                    </td>
                    <td className="p-2 text-green-600">
                      {transaction.credit_amount ? `₹${transaction.credit_amount}` : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );

  const handleReset = () => {
    if (documentData && documentData.extracted_data) {
      try {
        setEditableData(JSON.parse(JSON.stringify(documentData.extracted_data)));
      } catch (error) {
        setEditableData({ ...documentData.extracted_data });
      }
      setIsEditing({});
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-7xl w-full max-h-[95vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              Document Verification & Editing
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              {documentData.filename} • {documentData.document_type}
            </p>
            <div className="flex items-center mt-2 space-x-4 text-xs text-gray-500">
              <span>Step {(documentData.documentIndex || 0) + 1} of {documentData.totalDocuments || 1}</span>
              <span>•</span>
              <span className={documentData.file instanceof File ? 'text-green-600' : 'text-red-500'}>
                File: {documentData.file instanceof File ? 'Valid' : 'Invalid'}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex h-[calc(95vh-200px)]">
          {/* Document Preview - Left Side */}
          <div className="w-1/2 p-6 border-r border-gray-200 bg-gray-50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-800">Document Preview</h3>
              <div className="text-xs text-gray-500">
                {documentData.file?.size ? `${(documentData.file.size / 1024).toFixed(1)}KB` : ''}
              </div>
            </div>
            <div className="h-full bg-white rounded-lg shadow-sm">
              <DocumentPreview />
            </div>
          </div>

          {/* Extracted Data - Right Side */}
          <div className="w-1/2 p-6 overflow-y-auto bg-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-800">Extracted Data</h3>
              <button
                onClick={handleReset}
                className="flex items-center px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <RotateCcw size={16} className="mr-1" />
                Reset All
              </button>
            </div>

            {editableData.detected_document_type === 'tax_invoice' && renderTaxInvoiceDetails()}
            {editableData.detected_document_type === 'account_statement' && renderAccountStatementDetails()}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <div className="text-sm text-gray-600">
            Make sure all information is correct before submitting
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={onClose}
              className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors border border-gray-300"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className={`px-6 py-2 rounded-lg transition-colors flex items-center ${
                isSubmitting 
                ? 'bg-gray-400 text-white cursor-not-allowed' 
                : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                  Submitting...
                </>
              ) : (
                <>
                  <CheckCircle size={16} className="mr-2" />
                  Verify & Submit
                  <ArrowRight size={16} className="ml-2" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentVerificationModal;
