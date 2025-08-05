import React, { useState } from "react";
import {
  ChevronDownIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  EyeIcon,
  PencilIcon,
  EnvelopeIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";

const Company = () => {
  const [activeTab, setActiveTab] = useState("Business Details");

  const companyData = {
    name: "Apex Finance",
    location: "Latifa Tower, Dubai, United Arab Emirates",
    licenseZone: "----",
    baseCurrency: "AED",
    trn: "130084751889000",
    tradeLicenseValid: "until ----",
  };

  const businessDetails = {
    financialYear: "Jan - Dec",
    lastFYTurnover: "----",
    businessActivities: "----",
    jurisdiction: "----",
    sector: "Consulting, Trading",
  };

  const contacts = [
    {
      id: 1,
      name: "Pooja Srivastava",
      role: "CA",
      email: "pooja@vsimplifyco.com",
      phone: "545349735",
      avatar: "PS",
    },
    {
      id: 2,
      name: "Satish Kumar B",
      role: "Product Director",
      email: "satish@vsimplifyco.com",
      phone: "504630153",
      avatar: "S",
    },
  ];

  const kycDocuments = [
    {
      id: 1,
      category: "Trade License",
      name: "MicrosoftTeams-image (29).png",
      uploadDate: "11/06/2023",
    },
    {
      id: 2,
      category: "Memorandum Of Association",
      name: "MOA.png",
      uploadDate: "11/06/2023",
    },
    {
      id: 3,
      category: "Shareholding Certificate",
      name: "shareholding.jpg",
      uploadDate: "11/06/2023",
    },
    {
      id: 4,
      category: "Establishment Card",
      name: "EstablishmentCard.jpg",
      uploadDate: "11/06/2023",
    },
  ];

  const tabs = [
    "Business Details",
    "COA",
    "R-M",
    "Currency",
    "Products & Services",
    "Tax Codes",
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h1 className="text-blue-500 font-medium text-lg">
              Company Details
            </h1>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white px-6">
        <div className="flex space-x-8 border-b">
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
      </div>

      {/* Main Content */}
      <div className="p-6">
        <div className="grid grid-cols-3 gap-6">
          {/* Left Column - Company Info & Business Details */}
          <div className="col-span-2 space-y-6">
            {/* Company Information Card */}
            <div className="bg-white rounded-lg border p-6">
              <div className="flex items-start space-x-4">
                {/* Building Icon */}
                <div className="w-16 h-16 bg-blue-100 rounded flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-8 h-8 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 8v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2"
                    />
                  </svg>
                </div>

                {/* Company Details */}
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    {companyData.name}
                  </h2>
                  <p className="text-gray-600 text-sm mb-4">
                    {companyData.location}
                  </p>

                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">License Zone</span>
                      <div className="text-gray-900">
                        {companyData.licenseZone}
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-500">Base Currency</span>
                      <div className="text-gray-900">
                        {companyData.baseCurrency}
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-500">TRN</span>
                      <div className="text-gray-900">{companyData.trn}</div>
                    </div>
                    <div className="col-span-3">
                      <span className="text-gray-500">Trade License Valid</span>
                      <div className="text-gray-900">
                        {companyData.tradeLicenseValid}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Detail Overview and Business Details */}
            <div className="bg-white rounded-lg border">
              <div className="bg-blue-500 text-white px-6 py-3 rounded-t-lg">
                <h3 className="font-medium">Detail Overview</h3>
              </div>

              <div className="p-6">
                <h4 className="font-medium text-gray-900 mb-4">
                  Business Details
                </h4>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Financial Year</span>
                    <div className="text-gray-900">
                      {businessDetails.financialYear}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-500">Last FY Turnover</span>
                    <div className="text-gray-900">
                      {businessDetails.lastFYTurnover}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-500">Business activities</span>
                    <div className="text-gray-900">
                      {businessDetails.businessActivities}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-500">Jurisdiction</span>
                    <div className="text-gray-900">
                      {businessDetails.jurisdiction}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-500">Sector</span>
                    <div className="text-gray-900">
                      {businessDetails.sector}
                    </div>
                  </div>
                </div>

                {/* Contact Person Section */}
                <div className="mt-8">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-medium text-gray-900">
                      Contact Person
                    </h4>
                    <PlusIcon className="w-5 h-5 text-blue-500 cursor-pointer" />
                  </div>

                  <div className="space-y-4">
                    {contacts.map((contact) => (
                      <div
                        key={contact.id}
                        className="flex items-center space-x-3 p-3 border rounded-lg"
                      >
                        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
                          {contact.avatar}
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">
                            {contact.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {contact.role}
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <EnvelopeIcon className="w-4 h-4" />
                            <span>{contact.email}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <PhoneIcon className="w-4 h-4" />
                            <span>{contact.phone}</span>
                          </div>
                        </div>
                        <PencilIcon className="w-4 h-4 text-gray-400 cursor-pointer" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - KYC Documents */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg border">
              <div className="flex items-center justify-between p-4 border-b">
                <h3 className="font-medium text-gray-900">KYC Documents</h3>
                <button className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded text-sm font-medium hover:bg-gray-200 transition-colors">
                  Upload
                </button>
              </div>

              <div className="p-4">
                <div className="space-y-6">
                  {kycDocuments.map((doc) => (
                    <div key={doc.id}>
                      <h4 className="text-sm font-medium text-gray-900 mb-2">
                        {doc.category}
                      </h4>
                      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-8 h-8 bg-red-100 rounded flex items-center justify-center flex-shrink-0">
                          <svg
                            className="w-4 h-4 text-red-600"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-gray-900 truncate">
                            {doc.name}
                          </div>
                          <div className="text-xs text-gray-500">
                            {doc.uploadDate}
                          </div>
                        </div>
                        <EyeIcon className="w-4 h-4 text-gray-400 cursor-pointer flex-shrink-0" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Company;
