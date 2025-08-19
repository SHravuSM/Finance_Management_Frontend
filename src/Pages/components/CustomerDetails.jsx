// import { useParams, Link } from "react-router-dom";
// import { useState, useEffect } from "react";
// import { customers } from "./Customers";
// import {
//   UserCircleIcon,
//   EnvelopeIcon,
//   PhoneIcon,
//   MapPinIcon,
//   BanknotesIcon,
// } from "@heroicons/react/24/solid";

// const CustomerDetails = () => {
//   const { id } = useParams();
//   const [customer, setCustomer] = useState(null);

//   useEffect(() => {
//     const found = customers.find((c) => c.customerName == id);
//     setCustomer(found);
//   }, [id]);

//   if (!customer) {
//     return <div className="p-6 text-gray-500">Loading customer details...</div>;
//   }

//   return (
//     <div className="bg-gray-50 min-h-screen flex justify-center p-6">
//       <div className="bg-white rounded-lg shadow-lg w-full max-w-3xl overflow-hidden">
//         {/* Header / Profile Banner */}
//         <div className="bg-green-600 h-32 relative">
//           <div className="absolute -bottom-12 left-6">
//             <UserCircleIcon className="h-24 w-24 text-white bg-green-500 rounded-full p-1 border-4 border-white" />
//           </div>
//         </div>

//         {/* Main Content */}
//         <div className="p-6 mt-12">
//           <h1 className="text-3xl font-bold text-gray-800">
//             {customer.customerName}
//           </h1>
//           <p className="text-gray-500">{customer.customerLedgerName}</p>

//           {/* Financial Info */}
//           <div className="grid grid-cols-3 gap-4 my-6">
//             <div className="bg-gray-100 p-4 rounded text-center">
//               <p className="text-sm text-gray-500">Total Receivable</p>
//               <p className="text-lg font-semibold text-red-500">
//                 {customer.totalReceivable}
//               </p>
//             </div>
//             <div className="bg-gray-100 p-4 rounded text-center">
//               <p className="text-sm text-gray-500">Receipts</p>
//               <p className="text-lg font-semibold text-green-500">
//                 {customer.receipts}
//               </p>
//             </div>
//             <div className="bg-gray-100 p-4 rounded text-center">
//               <p className="text-sm text-gray-500">Balance</p>
//               <p className="text-lg font-semibold text-yellow-600">
//                 {customer.balance}
//               </p>
//             </div>
//           </div>

//           {/* Contact Information */}
//           <div className="border-t pt-4 space-y-3">
//             <div className="flex items-center gap-3">
//               <EnvelopeIcon className="h-5 w-5 text-blue-500" />
//               <span>{customer.email || "N/A"}</span>
//             </div>
//             <div className="flex items-center gap-3">
//               <PhoneIcon className="h-5 w-5 text-green-500" />
//               <span>{customer.phone || "N/A"}</span>
//             </div>
//             <div className="flex items-start gap-3">
//               <MapPinIcon className="h-5 w-5 text-red-500 flex-shrink-0" />
//               <span>{customer.address || "N/A"}</span>
//             </div>
//           </div>

//           {/* Back Button */}
//           <div className="mt-6">
//             <Link
//               to="../customers"
//               className="inline-block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
//             >
//               Back to Customers
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CustomerDetails;


// import { useParams, Link } from "react-router-dom";
// import { useState, useEffect } from "react";
// import { customers } from "./Customers";
// import {
//   UserCircleIcon,
//   EnvelopeIcon,
//   PhoneIcon,
//   MapPinIcon,
// } from "@heroicons/react/24/outline";

// const CustomerDetails = () => {
//   const { id } = useParams();
//   const [customer, setCustomer] = useState(null);

//   useEffect(() => {
//     const found = customers.find((c) => c.customerName === id);
//     setCustomer(found);
//   }, [id]);

//   if (!customer) {
//     return (
//       <div className="p-10 text-center text-gray-500">
//         Loading customer details...
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white min-h-screen flex flex-col">
//       {/* Header */}
//       <div className="flex items-center p-6 border-b border-gray-200">
//         <UserCircleIcon className="w-20 h-20 text-gray-400" />
//         <div className="ml-4">
//           <h1 className="text-2xl font-semibold text-gray-800">
//             {customer.customerName}
//           </h1>
//           <p className="text-sm text-gray-500">{customer.customerLedgerName}</p>
//         </div>
//       </div>

//       {/* Financial Summary */}
//       <div className="grid grid-cols-3 divide-x divide-gray-200 text-center bg-gray-50 border-b border-gray-200">
//         <div className="p-4">
//           <p className="text-xs text-gray-500">Total Receivable</p>
//           <p className="text-sm font-medium text-red-500">
//             {customer.totalReceivable}
//           </p>
//         </div>
//         <div className="p-4">
//           <p className="text-xs text-gray-500">Receipts</p>
//           <p className="text-sm font-medium text-green-500">
//             {customer.receipts}
//           </p>
//         </div>
//         <div className="p-4">
//           <p className="text-xs text-gray-500">Balance</p>
//           <p className="text-sm font-medium text-yellow-600">
//             {customer.balance}
//           </p>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="flex-1 p-6 space-y-4">
//         <div className="flex items-center text-sm text-gray-700">
//           <EnvelopeIcon className="w-4 h-4 text-blue-500 mr-2" />
//           {customer.email || "N/A"}
//         </div>
//         <div className="flex items-center text-sm text-gray-700">
//           <PhoneIcon className="w-4 h-4 text-green-500 mr-2" />
//           {customer.phone || "N/A"}
//         </div>
//         <div className="flex items-start text-sm text-gray-700">
//           <MapPinIcon className="w-4 h-4 text-red-500 mr-2 mt-[2px]" />
//           {customer.address || "N/A"}
//         </div>
//       </div>

//       {/* Footer */}
//       <div className="p-6 border-t border-gray-200 flex justify-end bg-gray-50">
//         <Link
//           to="../customers"
//           className="px-4 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition"
//         >
//           Back to Customers
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default CustomerDetails;



// import { useParams, Link } from "react-router-dom";
// import { useState, useEffect } from "react";
// import { customers } from "./Customers";
// import {
//   UserCircleIcon,
//   EnvelopeIcon,
//   PhoneIcon,
//   MapPinIcon,
// } from "@heroicons/react/24/solid";

// const CustomerDetails = () => {
//   const { id } = useParams();
//   const [customer, setCustomer] = useState(null);

//   useEffect(() => {
//     const found = customers.find((c) => c.customerName === id);
//     setCustomer(found);
//   }, [id]);

//   if (!customer) {
//     return (
//       <div className="p-10 text-center text-gray-500">
//         Loading customer details...
//       </div>
//     );
//   }

//   return (
//     <div className="bg-gray-50 min-h-screen flex flex-col">
//       {/* Green Banner Header */}
//       <div className="bg-green-600 h-40 relative flex items-end px-6 pb-6">
//         <UserCircleIcon className="h-24 w-24 text-white bg-green-500 rounded-full p-1 border-4 border-white shadow-lg" />
//         <div className="ml-4 text-white">
//           <h1 className="text-3xl font-bold">{customer.customerName}</h1>
//           <p className="text-sm opacity-90">{customer.customerLedgerName}</p>
//         </div>
//       </div>

//       {/* Financial Info */}
//       <div className="grid grid-cols-3 gap-4 bg-white p-6 border-b border-gray-200">
//         <div className="bg-gray-100 p-4 rounded text-center">
//           <p className="text-sm text-gray-500">Total Receivable</p>
//           <p className="text-lg font-semibold text-red-500">
//             {customer.totalReceivable}
//           </p>
//         </div>
//         <div className="bg-gray-100 p-4 rounded text-center">
//           <p className="text-sm text-gray-500">Receipts</p>
//           <p className="text-lg font-semibold text-green-500">
//             {customer.receipts}
//           </p>
//         </div>
//         <div className="bg-gray-100 p-4 rounded text-center">
//           <p className="text-sm text-gray-500">Balance</p>
//           <p className="text-lg font-semibold text-yellow-600">
//             {customer.balance}
//           </p>
//         </div>
//       </div>

//       {/* Contact Information */}
//       <div className="flex-1 bg-white p-6 space-y-3">
//         <div className="flex items-center gap-3">
//           <EnvelopeIcon className="h-5 w-5 text-green-500" />
//           <span>{customer.email || "N/A"}</span>
//         </div>
//         <div className="flex items-center gap-3">
//           <PhoneIcon className="h-5 w-5 text-green-500" />
//           <span>{customer.phone || "N/A"}</span>
//         </div>
//         <div className="flex items-start gap-3">
//           <MapPinIcon className="h-5 w-5 text-green-500 flex-shrink-0" />
//           <span>{customer.address || "N/A"}</span>
//         </div>
//       </div>

//       {/* Footer */}
//       <div className="p-6 border-t border-gray-200 flex justify-end bg-gray-50">
//         <Link
//           to="../customers"
//           className="inline-block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
//         >
//           Back to Customers
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default CustomerDetails;


import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { customers } from "./Customers";
import {
  UserCircleIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
} from "@heroicons/react/24/solid";

const CustomerDetails = () => {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    const found = customers.find((c) => c.customerName === id);
    setCustomer(found);
  }, [id]);

  if (!customer) {
    return (
      <div className="p-6 text-center text-gray-500">
        Loading customer details...
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-green-600 min-h-[120px] flex flex-col sm:flex-row sm:items-end px-4 sm:px-6 py-6 sm:pb-6">
        <UserCircleIcon className="h-20 w-20 sm:h-24 sm:w-24 text-white bg-green-500 rounded-full p-1 border-4 border-white shadow-lg" />
        <div className="sm:ml-4 mt-4 sm:mt-0 text-white">
          <h1 className="text-2xl sm:text-3xl font-bold">{customer.customerName}</h1>
          <p className="text-sm opacity-90">{customer.customerLedgerName}</p>
        </div>
      </div>

      {/* Financial Info */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white p-4 sm:p-6 border-b border-gray-200">
        <div className="bg-gray-100 p-4 rounded text-center">
          <p className="text-xs sm:text-sm text-gray-500">Total Receivable</p>
          <p className="text-base sm:text-lg font-semibold text-red-500">
            {customer.totalReceivable}
          </p>
        </div>
        <div className="bg-gray-100 p-4 rounded text-center">
          <p className="text-xs sm:text-sm text-gray-500">Receipts</p>
          <p className="text-base sm:text-lg font-semibold text-green-500">
            {customer.receipts}
          </p>
        </div>
        <div className="bg-gray-100 p-4 rounded text-center">
          <p className="text-xs sm:text-sm text-gray-500">Balance</p>
          <p className="text-base sm:text-lg font-semibold text-yellow-600">
            {customer.balance}
          </p>
        </div>
      </div>

      {/* Contact Info */}
      <div className="flex-1 bg-white p-4 sm:p-6 space-y-3">
        <div className="flex items-center gap-2 text-sm sm:text-base">
          <EnvelopeIcon className="h-5 w-5 text-green-500" />
          <span>{customer.email || "N/A"}</span>
        </div>
        <div className="flex items-center gap-2 text-sm sm:text-base">
          <PhoneIcon className="h-5 w-5 text-green-500" />
          <span>{customer.phone || "N/A"}</span>
        </div>
        <div className="flex items-start gap-2 text-sm sm:text-base">
          <MapPinIcon className="h-5 w-5 text-green-500 flex-shrink-0" />
          <span>{customer.address || "N/A"}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 sm:p-6 border-t border-gray-200 flex justify-end bg-gray-50">
        <Link
          to="../customers"
          className="px-3 sm:px-4 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition"
        >
          Back to Customers
        </Link>
      </div>
    </div>
  );
};

export default CustomerDetails;
