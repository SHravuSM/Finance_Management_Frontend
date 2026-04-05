// // import { useState, useEffect } from "react";
// // import { useParams, Link } from "react-router-dom";
// // import { suppliers } from "./Suppliers";
// // import {
// //   UserCircleIcon,
// //   EnvelopeIcon,
// //   PhoneIcon,
// //   MapPinIcon,
// //   BanknotesIcon,
// // } from "@heroicons/react/24/solid";

// // const SupplierDetails = () => {
// //   const { id } = useParams();
// //   const [user, setUser] = useState(null);

// //   useEffect(() => {
// //     const res = suppliers.find((e) => e.supplierName === id);
// //     setUser(res);
// //   }, [id]);

// //   if (!user) {
// //     return <div className="p-6 text-gray-500">Loading supplier details...</div>;
// //   }

// //   return (
// //     <div className="bg-gray-50 min-h-screen flex justify-center p-6">
// //       <div className="bg-white rounded-lg shadow-lg w-full max-w-3xl overflow-hidden">
// //         {/* Header / Profile Banner */}
// //         <div className="bg-blue-600 h-32 relative">
// //           <div className="absolute -bottom-12 left-6">
// //             <UserCircleIcon className="h-24 w-24 text-white bg-blue-500 rounded-full p-1 border-4 border-white" />
// //           </div>
// //         </div>

// //         {/* Main Content */}
// //         <div className="p-6 mt-12">
// //           <h1 className="text-3xl font-bold text-gray-800">
// //             {user.supplierName}
// //           </h1>
// //           <p className="text-gray-500">{user.supplierLedgerName}</p>

// //           {/* Financial Info */}
// //           <div className="grid grid-cols-3 gap-4 my-6">
// //             <div className="bg-gray-100 p-4 rounded text-center">
// //               <p className="text-sm text-gray-500">Total Payable</p>
// //               <p className="text-lg font-semibold text-red-500">
// //                 ₹{user.totalPayable}
// //               </p>
// //             </div>
// //             <div className="bg-gray-100 p-4 rounded text-center">
// //               <p className="text-sm text-gray-500">Paid</p>
// //               <p className="text-lg font-semibold text-green-500">
// //                 ₹{user.paid}
// //               </p>
// //             </div>
// //             <div className="bg-gray-100 p-4 rounded text-center">
// //               <p className="text-sm text-gray-500">Balance</p>
// //               <p className="text-lg font-semibold text-yellow-600">
// //                 ₹{user.balance}
// //               </p>
// //             </div>
// //           </div>

// //           {/* Contact Information */}
// //           <div className="border-t pt-4 space-y-3">
// //             <div className="flex items-center gap-3">
// //               <EnvelopeIcon className="h-5 w-5 text-blue-500" />
// //               <span>{user.contact || "N/A"}</span>
// //             </div>
// //             <div className="flex items-center gap-3">
// //               <PhoneIcon className="h-5 w-5 text-green-500" />
// //               <span>{user.phone || "N/A"}</span>
// //             </div>
// //             <div className="flex items-start gap-3">
// //               <MapPinIcon className="h-5 w-5 text-red-500 flex-shrink-0" />
// //               <span>{user.address || "N/A"}</span>
// //             </div>
// //           </div>

// //           {/* Back Button */}
// //           <div className="mt-6">
// //             <Link
// //               to="/suppliers"
// //               className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
// //             >
// //               Back to Suppliers
// //             </Link>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default SupplierDetails;

// // import { useState, useEffect } from "react";
// // import { useParams, Link } from "react-router-dom";
// // import { suppliers } from "./Suppliers";
// // import {
// //   UserCircleIcon,
// //   EnvelopeIcon,
// //   PhoneIcon,
// //   MapPinIcon,
// // } from "@heroicons/react/24/outline";

// // const SupplierDetails = () => {
// //   const { id } = useParams();
// //   const [user, setUser] = useState(null);

// //   useEffect(() => {
// //     const res = suppliers.find((e) => e.supplierName === id);
// //     setUser(res);
// //   }, [id]);

// //   if (!user) {
// //     return <div className="p-10 text-center text-gray-500">Loading supplier details...</div>;
// //   }

// //   return (
// //     <div className="bg-white min-h-screen flex flex-col">
// //       {/* Header */}
// //       <div className="flex items-center p-6 border-b border-gray-200">
// //         <UserCircleIcon className="w-20 h-20 text-gray-400" />
// //         <div className="ml-4">
// //           <h1 className="text-2xl font-semibold text-gray-800">{user.supplierName}</h1>
// //           <p className="text-sm text-gray-500">{user.supplierLedgerName}</p>
// //         </div>
// //       </div>

// //       {/* Financial Summary */}
// //       <div className="grid grid-cols-3 divide-x divide-gray-200 text-center bg-gray-50 border-b border-gray-200">
// //         <div className="p-4">
// //           <p className="text-xs text-gray-500">Total Payable</p>
// //           <p className="text-sm font-medium text-red-500">₹{user.totalPayable}</p>
// //         </div>
// //         <div className="p-4">
// //           <p className="text-xs text-gray-500">Paid</p>
// //           <p className="text-sm font-medium text-green-500">₹{user.paid}</p>
// //         </div>
// //         <div className="p-4">
// //           <p className="text-xs text-gray-500">Balance</p>
// //           <p className="text-sm font-medium text-yellow-600">₹{user.balance}</p>
// //         </div>
// //       </div>

// //       {/* Main Content */}
// //       <div className="flex-1 p-6 space-y-4">
// //         <div className="flex items-center text-sm text-gray-700">
// //           <EnvelopeIcon className="w-4 h-4 text-blue-500 mr-2" />
// //           {user.contact || "N/A"}
// //         </div>
// //         <div className="flex items-center text-sm text-gray-700">
// //           <PhoneIcon className="w-4 h-4 text-green-500 mr-2" />
// //           {user.phone || "N/A"}
// //         </div>
// //         <div className="flex items-start text-sm text-gray-700">
// //           <MapPinIcon className="w-4 h-4 text-red-500 mr-2 mt-[2px]" />
// //           {user.address || "N/A"}
// //         </div>
// //       </div>

// //       {/* Footer */}
// //       <div className="p-6 border-t border-gray-200 flex justify-end bg-gray-50">
// //         <Link
// //           to="/suppliers"
// //           className="px-4 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition"
// //         >
// //           Back to Suppliers
// //         </Link>
// //       </div>
// //     </div>
// //   );
// // };

// // export default SupplierDetails;

// // import { useState, useEffect } from "react";
// // import { useParams, Link } from "react-router-dom";
// // import { suppliers } from "./Suppliers";
// // import {
// //   UserCircleIcon,
// //   EnvelopeIcon,
// //   PhoneIcon,
// //   MapPinIcon,
// // } from "@heroicons/react/24/solid";

// // const SupplierDetails = () => {
// //   const { id } = useParams();
// //   const [user, setUser] = useState(null);

// //   useEffect(() => {
// //     const res = suppliers.find((e) => e.supplierName === id);
// //     setUser(res);
// //   }, [id]);

// //   if (!user) {
// //     return (
// //       <div className="p-6 text-gray-500">
// //         Loading supplier details...
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="bg-gray-50 min-h-screen flex flex-col">
// //       {/* Blue Banner Header */}
// //       <div className="bg-blue-600 h-40 relative flex items-end px-6 pb-6">
// //         <UserCircleIcon className="h-24 w-24 text-white bg-blue-500 rounded-full p-1 border-4 border-white shadow-lg" />
// //         <div className="ml-4 text-white">
// //           <h1 className="text-3xl font-bold">{user.supplierName}</h1>
// //           <p className="text-sm opacity-90">{user.supplierLedgerName}</p>
// //         </div>
// //       </div>

// //       {/* Financial Info */}
// //       <div className="grid grid-cols-3 gap-4 bg-white p-6 border-b border-gray-200">
// //         <div className="bg-gray-100 p-4 rounded text-center">
// //           <p className="text-sm text-gray-500">Total Payable</p>
// //           <p className="text-lg font-semibold text-red-500">
// //             ₹{user.totalPayable}
// //           </p>
// //         </div>
// //         <div className="bg-gray-100 p-4 rounded text-center">
// //           <p className="text-sm text-gray-500">Paid</p>
// //           <p className="text-lg font-semibold text-green-500">
// //             ₹{user.paid}
// //           </p>
// //         </div>
// //         <div className="bg-gray-100 p-4 rounded text-center">
// //           <p className="text-sm text-gray-500">Balance</p>
// //           <p className="text-lg font-semibold text-yellow-600">
// //             ₹{user.balance}
// //           </p>
// //         </div>
// //       </div>

// //       {/* Contact Information */}
// //       <div className="flex-1 bg-white p-6 space-y-3">
// //         <div className="flex items-center gap-3">
// //           <EnvelopeIcon className="h-5 w-5 text-blue-500" />
// //           <span>{user.contact || "N/A"}</span>
// //         </div>
// //         <div className="flex items-center gap-3">
// //           <PhoneIcon className="h-5 w-5 text-green-500" />
// //           <span>{user.phone || "N/A"}</span>
// //         </div>
// //         <div className="flex items-start gap-3">
// //           <MapPinIcon className="h-5 w-5 text-red-500 flex-shrink-0" />
// //           <span>{user.address || "N/A"}</span>
// //         </div>
// //       </div>

// //       {/* Footer */}
// //       <div className="p-6 border-t border-gray-200 flex justify-end bg-gray-50">
// //         <Link
// //           to="/suppliers"
// //           className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
// //         >
// //           Back to Suppliers
// //         </Link>
// //       </div>
// //     </div>
// //   );
// // };

// // export default SupplierDetails;

// import { useState, useEffect } from "react";
// import { useParams, Link } from "react-router-dom";
// import { suppliers } from "./Suppliers";
// import {
//   UserCircleIcon,
//   EnvelopeIcon,
//   PhoneIcon,
//   MapPinIcon,
// } from "@heroicons/react/24/solid";

// const SupplierDetails = () => {
//   const { id } = useParams();
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const res = suppliers.find((e) => e.supplierName === id);
//     setUser(res);
//   }, [id]);

//   if (!user) {
//     return (
//       <div className="p-6 text-center text-gray-500">
//         Loading supplier details...
//       </div>
//     );
//   }

//   return (
//     <div className="bg-gray-50 min-h-screen flex flex-col">
//       {/* Header */}
//       <div className="bg-blue-600 min-h-[120px] flex flex-col sm:flex-row sm:items-end px-4 sm:px-6 py-6 sm:pb-6">
//         <UserCircleIcon className="h-20 w-20 sm:h-24 sm:w-24 text-white bg-blue-500 rounded-full p-1 border-4 border-white shadow-lg" />
//         <div className="sm:ml-4 mt-4 sm:mt-0 text-white">
//           <h1 className="text-2xl sm:text-3xl font-bold">
//             {user.supplierName}
//           </h1>
//           <p className="text-sm opacity-90">{user.supplierLedgerName}</p>
//         </div>
//       </div>

//       {/* Financial Info */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white p-4 sm:p-6 border-b border-gray-200">
//         <div className="bg-gray-100 p-4 rounded text-center">
//           <p className="text-xs sm:text-sm text-gray-500">Total Payable</p>
//           <p className="text-base sm:text-lg font-semibold text-red-500">
//             ₹{user.totalPayable}
//           </p>
//         </div>
//         <div className="bg-gray-100 p-4 rounded text-center">
//           <p className="text-xs sm:text-sm text-gray-500">Paid</p>
//           <p className="text-base sm:text-lg font-semibold text-green-500">
//             ₹{user.paid}
//           </p>
//         </div>
//         <div className="bg-gray-100 p-4 rounded text-center">
//           <p className="text-xs sm:text-sm text-gray-500">Balance</p>
//           <p className="text-base sm:text-lg font-semibold text-yellow-600">
//             ₹{user.balance}
//           </p>
//         </div>
//       </div>

//       {/* Contact Info */}
//       <div className="flex-1 bg-white p-4 sm:p-6 space-y-3">
//         <div className="flex items-center gap-2 text-sm sm:text-base">
//           <EnvelopeIcon className="h-5 w-5 text-blue-500" />
//           <span>{user.contact || "N/A"}</span>
//         </div>
//         <div className="flex items-center gap-2 text-sm sm:text-base">
//           <PhoneIcon className="h-5 w-5 text-green-500" />
//           <span>{user.phone || "N/A"}</span>
//         </div>
//         <div className="flex items-start gap-2 text-sm sm:text-base">
//           <MapPinIcon className="h-5 w-5 text-red-500 flex-shrink-0" />
//           <span>{user.address || "N/A"}</span>
//         </div>
//       </div>

//       {/* Footer */}
//       <div className="p-4 sm:p-6 border-t border-gray-200 flex justify-end bg-gray-50">
//         <Link
//           to="../suppliers"
//           className="px-3 sm:px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition"
//         >
//           Back to Suppliers
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default SupplierDetails;

import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useInvoiceStore } from "../store/slices/invoiceStore"; // Adjust path as needed
import {
  UserCircleIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  BuildingOfficeIcon,
  CreditCardIcon,
} from "@heroicons/react/24/solid";

const SupplierDetails = () => {
  const { id } = useParams();
  const [supplier, setSupplier] = useState(null);
  const getSupplierById = useInvoiceStore((state) => state.getSupplierById);

  useEffect(() => {
    const supplierData = getSupplierById(id);
    setSupplier(supplierData);
  }, [id, getSupplierById]);

  if (!supplier) {
    return (
      <div className="p-6 text-center text-gray-500">
        Loading supplier details...
      </div>
    );
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);
  };

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-blue-600 min-h-[120px] flex flex-col sm:flex-row sm:items-end px-4 sm:px-6 py-6 sm:pb-6">
        <UserCircleIcon className="h-20 w-20 sm:h-24 sm:w-24 text-white bg-blue-500 rounded-full p-1 border-4 border-white shadow-lg" />
        <div className="sm:ml-4 mt-4 sm:mt-0 text-white">
          <h1 className="text-2xl sm:text-3xl font-bold">
            {supplier.supplierName}
          </h1>
          <p className="text-sm opacity-90">GSTIN: {supplier.gstin}</p>
        </div>
      </div>

      {/* Financial Info */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white p-4 sm:p-6 border-b border-gray-200">
        <div className="bg-gray-100 p-4 rounded text-center">
          <p className="text-xs sm:text-sm text-gray-500">Total Payable</p>
          <p className="text-base sm:text-lg font-semibold text-red-500">
            {formatCurrency(supplier.totalPayable)}
          </p>
        </div>
        <div className="bg-gray-100 p-4 rounded text-center">
          <p className="text-xs sm:text-sm text-gray-500">Paid</p>
          <p className="text-base sm:text-lg font-semibold text-green-500">
            {supplier.paid > 0 ? formatCurrency(supplier.paid) : "---"}
          </p>
        </div>
        <div className="bg-gray-100 p-4 rounded text-center">
          <p className="text-xs sm:text-sm text-gray-500">Balance</p>
          <p className="text-base sm:text-lg font-semibold text-yellow-600">
            {supplier.balance > 0
              ? `${formatCurrency(supplier.balance)} Cr`
              : supplier.balance < 0
                ? `${formatCurrency(Math.abs(supplier.balance))} Dr`
                : "---"}
          </p>
        </div>
      </div>

      {/* Contact & Address Info */}
      <div className="flex-1 bg-white p-4 sm:p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Contact Information
        </h2>

        {supplier.contact?.email && (
          <div className="flex items-center gap-2 text-sm sm:text-base">
            <EnvelopeIcon className="h-5 w-5 text-blue-500" />
            <span>{supplier.contact.email}</span>
          </div>
        )}

        {supplier.contact?.phone && (
          <div className="flex items-center gap-2 text-sm sm:text-base">
            <PhoneIcon className="h-5 w-5 text-green-500" />
            <span>{supplier.contact.phone}</span>
          </div>
        )}

        {supplier.address && (
          <div className="flex items-start gap-2 text-sm sm:text-base">
            <MapPinIcon className="h-5 w-5 text-red-500 flex-shrink-0 mt-1" />
            <div>
              <p>{supplier.address.street}</p>
              <p>
                {supplier.address.city}, {supplier.address.state}{" "}
                {supplier.address.postal_code}
              </p>
            </div>
          </div>
        )}

        {/* Bank Details */}
        {supplier.bankDetails && (
          <div className="mt-6">
            <h3 className="text-md font-semibold text-gray-800 mb-3">
              Bank Details
            </h3>
            <div className="bg-gray-50 p-4 rounded">
              <div className="flex items-start gap-2 text-sm">
                <CreditCardIcon className="h-5 w-5 text-purple-500 flex-shrink-0 mt-1" />
                <div>
                  <p>
                    <strong>Bank:</strong> {supplier.bankDetails.bank_name}
                  </p>
                  <p>
                    <strong>Account:</strong>{" "}
                    {supplier.bankDetails.account_number}
                  </p>
                  <p>
                    <strong>IFSC:</strong> {supplier.bankDetails.ifsc}
                  </p>
                  {supplier.bankDetails.branch && (
                    <p>
                      <strong>Branch:</strong> {supplier.bankDetails.branch}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Invoice Count */}
        <div className="mt-6 bg-blue-50 p-4 rounded">
          <p className="text-sm text-blue-800">
            <strong>Total Invoices:</strong> {supplier.invoices.length}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 sm:p-6 border-t border-gray-200 flex justify-end bg-gray-50">
        <Link
          to="../suppliers"
          className="px-3 sm:px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition"
        >
          Back to Suppliers
        </Link>
      </div>
    </div>
  );
};

export default SupplierDetails;
