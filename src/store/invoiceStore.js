import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useInvoiceStore = create(
  persist(
    (set, get) => ({
      // Store the raw invoice data from API
      rawInvoiceData: [],
      processedDocuments: [],
      processingStats: {
        successful: 0,
        failed: 0,
        total: 0
      },

      // Actions
      setRawInvoiceData: (data) => set({ rawInvoiceData: data }),
      
      addInvoiceData: (newData) => set((state) => ({
        rawInvoiceData: [...state.rawInvoiceData, newData]
      })),

      setProcessedDocuments: (docs) => set({ processedDocuments: docs }),
      
      addProcessedDocuments: (newDocs) => set((state) => ({
        processedDocuments: [...newDocs, ...state.processedDocuments]
      })),

      setProcessingStats: (stats) => set({ processingStats: stats }),

      // Process API results and update store
      processUploadResults: (apiResults) => {
        const state = get();
        
        // Update processing stats
        const stats = {
          successful: apiResults.successful || 0,
          failed: apiResults.failed || 0,
          total: (apiResults.successful || 0) + (apiResults.failed || 0)
        };
        
        // Add raw data to store
        if (apiResults.segregated_results) {
          get().addInvoiceData(apiResults.segregated_results);
        }

        // Convert to processed documents for table display
        const newDocuments = [];
        Object.entries(apiResults.segregated_results || {}).forEach(([type, docs]) => {
          docs.forEach((doc, index) => {
            newDocuments.push({
              id: state.processedDocuments.length + newDocuments.length + 1,
              uploadTime: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString().slice(0, -3) + "...",
              docId: `DOC${(24050 + state.processedDocuments.length + newDocuments.length + 1)}`,
              fileName: doc.filename || `Document_${index + 1}`,
              status: doc.success ? "Ready for Posting" : "Processing Failed",
              type: type.replace('_', ' ').toUpperCase(),
              partyName: doc.extracted_data?.buyer?.name || doc.extracted_data?.seller?.name || "",
              postedBy: "",
              fileSize: doc.file_size ? `${(doc.file_size / 1024).toFixed(2)}KB` : "0KB",
              postedTime: "",
              rawData: doc
            });
          });
        });

        // Update store
        set({
          processingStats: stats,
          processedDocuments: [...newDocuments, ...state.processedDocuments]
        });
      },

      // Get all bank statements
      getBankStatements: () => {
        const { rawInvoiceData } = get();
        const bankStatements = [];
        
        rawInvoiceData.forEach((dataGroup) => {
          if (dataGroup.account_statement && Array.isArray(dataGroup.account_statement)) {
            dataGroup.account_statement.forEach((statement, index) => {
              if (statement.extracted_data) {
                const extractedData = statement.extracted_data;
                bankStatements.push({
                  id: statement.filename || `statement_${Date.now()}_${index}`,
                  fileName: statement.filename || `Bank Statement ${index + 1}`,
                  fileSize: statement.file_size || 0,
                  status: statement.success ? "Ready for Posting" : "Processing Failed",
                  documentType: statement.document_type || "account_statement",
                  uploadTime: new Date().toLocaleString(),
                  
                  // Account Information
                  accountId: extractedData.account_summary?.account_id || "",
                  bankName: extractedData.seller?.name || "Unknown Bank",
                  accountHolder: extractedData.buyer?.name || "",
                  currency: extractedData.document_info?.currency || "INR",
                  accountType: "Saving", // Default, can be enhanced
                  
                  // Statement Period
                  statementPeriod: {
                    start: extractedData.document_info?.statement_period_start || "",
                    end: extractedData.document_info?.statement_period_end || ""
                  },
                  generatedDate: extractedData.document_info?.generated_date || "",
                  
                  // Financial Summary
                  accountSummary: {
                    openingBalance: extractedData.account_summary?.opening_balance || 0,
                    closingBalance: extractedData.account_summary?.closing_balance || 0,
                    totalInvoiced: extractedData.account_summary?.total_invoiced || 0,
                    totalPaid: extractedData.account_summary?.total_paid || 0,
                    adjustments: extractedData.account_summary?.adjustments || 0
                  },
                  
                  // Contact Information
                  bankContact: extractedData.seller?.contact || {},
                  bankAddress: extractedData.seller?.address || "",
                  gstin: extractedData.seller?.gstin || "",
                  
                  // Transactions
                  transactions: extractedData.transactions || [],
                  totalTransactions: (extractedData.transactions || []).length,
                  
                  // Processing Info
                  processingTime: statement.processing_time || 0,
                  rawData: statement
                });
              }
            });
          }
        });
        
        return bankStatements;
      },

      // Get bank accounts (unique accounts from statements)
      getBankAccounts: () => {
        const statements = get().getBankStatements();
        const accountsMap = new Map();
        
        statements.forEach((statement) => {
          const accountKey = `${statement.accountId}_${statement.bankName}`;
          
          if (!accountsMap.has(accountKey)) {
            accountsMap.set(accountKey, {
              id: accountKey,
              accountId: statement.accountId,
              name: `${statement.bankName} - ${statement.currency}`,
              bankName: statement.bankName,
              accountHolder: statement.accountHolder,
              currency: statement.currency,
              accountType: statement.accountType,
              gstin: statement.gstin,
              address: statement.bankAddress,
              contact: statement.bankContact,
              statements: [],
              totalBalance: 0,
              lastStatementDate: null
            });
          }
          
          const account = accountsMap.get(accountKey);
          account.statements.push(statement);
          
          // Update latest balance and date
          if (statement.accountSummary.closingBalance) {
            account.totalBalance = statement.accountSummary.closingBalance;
          }
          
          const statementEndDate = new Date(statement.statementPeriod.end);
          if (!account.lastStatementDate || statementEndDate > account.lastStatementDate) {
            account.lastStatementDate = statementEndDate;
          }
        });
        
        return Array.from(accountsMap.values());
      },

      // Get statements by account ID
      getStatementsByAccount: (accountKey) => {
        const statements = get().getBankStatements();
        return statements.filter(statement => {
          const statementKey = `${statement.accountId}_${statement.bankName}`;
          return statementKey === accountKey;
        });
      },

      // Get statement by ID
      getStatementById: (id) => {
        const statements = get().getBankStatements();
        return statements.find(statement => statement.id === id);
      },

      // Get all unique suppliers from invoice data
      getSuppliers: () => {
        const { rawInvoiceData } = get();
        const suppliersMap = new Map();
        
        rawInvoiceData.forEach((dataGroup) => {
          // Handle tax_invoice type
          if (dataGroup.tax_invoice) {
            dataGroup.tax_invoice.forEach((invoice) => {
              if (invoice.success && invoice.extracted_data?.seller) {
                const seller = invoice.extracted_data.seller;
                const supplierId = seller.gstin || seller.name;
                
                if (!suppliersMap.has(supplierId)) {
                  suppliersMap.set(supplierId, {
                    id: supplierId,
                    supplierName: seller.name,
                    supplierLedgerName: seller.name,
                    gstin: seller.gstin,
                    address: seller.address,
                    contact: seller.contact,
                    bankDetails: seller.bank_details,
                    totalPayable: 0,
                    paid: 0,
                    balance: 0,
                    invoices: []
                  });
                }
                
                const supplier = suppliersMap.get(supplierId);
                const grandTotal = invoice.extracted_data.totals?.grand_total || 0;
                supplier.totalPayable += grandTotal;
                supplier.invoices.push(invoice);
                supplier.balance = supplier.totalPayable - supplier.paid;
              }
            });
          }

          // Handle other document types (excluding account_statement)
          Object.entries(dataGroup).forEach(([docType, documents]) => {
            if (docType !== 'tax_invoice' && docType !== 'account_statement' && Array.isArray(documents)) {
              documents.forEach((doc) => {
                if (doc.success && doc.extracted_data?.seller) {
                  const seller = doc.extracted_data.seller;
                  const supplierId = seller.gstin || seller.name;
                  
                  if (!suppliersMap.has(supplierId)) {
                    suppliersMap.set(supplierId, {
                      id: supplierId,
                      supplierName: seller.name,
                      supplierLedgerName: seller.name,
                      gstin: seller.gstin,
                      address: seller.address,
                      contact: seller.contact,
                      bankDetails: seller.bank_details,
                      totalPayable: 0,
                      paid: 0,
                      balance: 0,
                      invoices: []
                    });
                  }
                  
                  const supplier = suppliersMap.get(supplierId);
                  const grandTotal = doc.extracted_data.totals?.grand_total || 0;
                  supplier.totalPayable += grandTotal;
                  supplier.invoices.push(doc);
                  supplier.balance = supplier.totalPayable - supplier.paid;
                }
              });
            }
          });
        });
        
        return Array.from(suppliersMap.values());
      },

      // Get supplier by ID
      getSupplierById: (id) => {
        const suppliers = get().getSuppliers();
        return suppliers.find(supplier => supplier.id === id || supplier.supplierName === id);
      },

      // Clear all data
      clearAllData: () => set({
        rawInvoiceData: [],
        processedDocuments: [],
        processingStats: { successful: 0, failed: 0, total: 0 }
      })
    }),
    {
      name: 'invoice-storage',
      partialize: (state) => ({ 
        rawInvoiceData: state.rawInvoiceData,
        processedDocuments: state.processedDocuments,
        processingStats: state.processingStats
      })
    }
  )
);
