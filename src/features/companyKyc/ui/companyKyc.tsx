"use client";

import { useEffect, useState } from "react";
import {
  LIST_COMPANY_KYC,
  APPROVE_COMPANY_KYC,
} from "../lib/companyKycApi";
import { useCompanyKycStore } from "../models/companyKycStore";
import Notification from "@/components/ui/Notification";

const CompanyKyc = () => {
  const {
    kycs,
    isLoading,
    setKycs,
    updateKycStatus,
    setLoading,
  } = useCompanyKycStore();

  const [notifications, setNotifications] = useState<
    { message: string; type: "error" | "success"; id: number }[]
  >([]);

  const addNotification = (message: string, type: "error" | "success" = "success") => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { message, type, id }]);
  };

  const removeNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const page = 1;
  const limit = 20;

  const fetchCompanyKyc = async () => {
    setLoading(true);
    try {
      const data = await LIST_COMPANY_KYC({ page, limit });
      if (data) setKycs(data);
    } catch (error: any) {
      const message =
        error.response?.status === 401
          ? "We need to make sure it's still you! Please sign back in"
          : error.message || "Failed to fetch company KYC.";
      addNotification(message, "error");
    } finally {
      setLoading(false);
    }
  };

  const approveKyc = async (kycId: string) => {
    try {
      await APPROVE_COMPANY_KYC({ kyc_id: kycId });
      updateKycStatus(kycId, "approved");
      addNotification("KYC approved successfully!", "success");
    } catch (error: any) {
      const message =
        error.response?.status === 401
          ? "We need to make sure it's still you! Please sign back in"
          : error.message || "Failed to approve KYC.";
      addNotification(message, "error");
    }
  };

  useEffect(() => {
    fetchCompanyKyc();
  }, []);

  // return (
  //   <div className="p-6 bg-gray-50 min-h-screen relative">
  //     <h1 className="text-3xl font-bold mb-6 text-gray-800">
  //       Company KYC Dashboard
  //     </h1>

  //     {isLoading && <p className="text-gray-600">Loading...</p>}

  //     <ul className="space-y-4">
  //       {kycs.map((kyc: any) => (
  //         <li
  //           key={kyc.id}
  //           className="flex flex-col sm:flex-row sm:items-center justify-between border border-gray-200 rounded-lg bg-white p-5 shadow-sm hover:shadow-md transition-shadow"
  //         >
  //           <div className="flex-1 space-y-1">
  //             <p className="text-gray-800 font-semibold">
  //               <span className="font-medium text-gray-600">Legal Name: </span>
  //               {kyc.legal_name}
  //             </p>
  //             <p className="text-gray-800">
  //               <span className="font-medium text-gray-600">Business Type: </span>
  //               {kyc.business_type}
  //             </p>
  //             <p className="text-gray-800">
  //               <span className="font-medium text-gray-600">Document Type: </span>
  //               {kyc.document_kyc_type}
  //             </p>
  //             <p className="text-gray-800">
  //               <span className="font-medium text-gray-600">Status: </span>
  //               <span
  //                 className={`font-medium px-2 py-0.5 rounded text-white text-xs ${
  //                   kyc.verification_status === "approved"
  //                     ? "bg-green-600"
  //                     : kyc.verification_status === "rejected"
  //                     ? "bg-red-600"
  //                     : "bg-yellow-500"
  //                 }`}
  //               >
  //                 {kyc.verification_status}
  //               </span>
  //             </p>
  //           </div>

  //           <button
  //             disabled={kyc.verification_status === "approved"}
  //             onClick={() => approveKyc(kyc.id)}
  //             className={`mt-3 sm:mt-0 px-5 py-2 rounded text-white font-medium transition-colors shadow-sm hover:shadow-md ${
  //               kyc.verification_status === "approved"
  //                 ? "bg-gray-400 cursor-not-allowed"
  //                 : "bg-blue-600 hover:bg-blue-700"
  //             }`}
  //           >
  //             Approve
  //           </button>
  //         </li>
  //       ))}
  //     </ul>

  //     {/* Notifications */}
  //     {notifications.map((n) => (
  //       <Notification
  //         key={n.id}
  //         message={n.message}
  //         type={n.type}
  //         onClose={() => removeNotification(n.id)}
  //       />
  //     ))}
  //   </div>
  // );

return (
  <div className="p-8 bg-gray-100 min-h-screen">
    <h1 className="text-3xl font-bold mb-8 text-gray-900">
      Company KYC Dashboard
    </h1>

    {isLoading && <p className="text-gray-600">Loading...</p>}

    <ul className="space-y-6">
      {kycs.map((kyc: any) => {
        let documents: { name: string; fileUrls: string[] }[] = [];

        try {
          documents = kyc.document_url
            ? JSON.parse(kyc.document_url)
            : [];
        } catch {
          documents = [];
        }

        return (
          <li
            key={kyc.id}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-gray-100">
              <div className="flex flex-wrap justify-between items-start gap-6">
                <div className="space-y-2">
                  <h2 className="text-xl font-semibold text-gray-900">
                    {kyc.legal_name}
                  </h2>

                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-gray-700">
                    <p>
                      <span className="font-bold text-gray-700">
                        Business Type:
                      </span>{" "}
                      {kyc.business_type.charAt(0).toUpperCase() + kyc.business_type.slice(1)}
                    </p>

                    <p>
                      <span className="font-bold text-gray-700">
                        Document Type:
                      </span>{" "}
                      {kyc.document_type}
                    </p>

                    <p>
                      <span className="font-bold text-gray-700">
                        KYC Type: 
                      </span>{" "}
                      {kyc.document_kyc_type.charAt(0).toUpperCase() + kyc.document_kyc_type.slice(1)}
                    </p>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium ${
                    kyc.verification_status === "approved"
                      ? "bg-blue-100 text-blue-700"
                      : kyc.verification_status === "rejected"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {kyc.verification_status.charAt(0).toUpperCase() + kyc.verification_status.slice(1)}
                </span>
              </div>
            </div>

            {/* Documents */}
            <div className="px-6 py-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">
                Submitted Documents
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {documents.map((doc, idx) =>
                  doc.fileUrls.map((url, fileIdx) => (
                    <a
                      key={`${idx}-${fileIdx}`}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-3 p-4 rounded-xl border border-gray-200 bg-gray-50 hover:bg-blue-50 hover:border-blue-300 transition-all h-24"
                    >
                      {/* Icon */}
                      <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                        PDF
                      </div>

                      {/* Document name */}
                      <div className="text-sm font-medium text-gray-800 group-hover:text-blue-700 break-words leading-snug overflow-hidden">
                        {doc.name.charAt(0).toUpperCase() + doc.name.slice(1)}
                      </div>
                    </a>
                  ))
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="px-6 py-4 border-t border-gray-100 flex justify-end">
              <button
                disabled={kyc.verification_status === "approved"}
                onClick={() => approveKyc(kyc.id)}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                  kyc.verification_status === "approved"
                    ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700 hover:shadow"
                }`}
              >
                Approve
              </button>
            </div>
          </li>
        );
      })}
    </ul>

    {/* Notifications */}
    {notifications.map((n) => (
      <Notification
        key={n.id}
        message={n.message}
        type={n.type}
        onClose={() => removeNotification(n.id)}
      />
    ))}
  </div>
);

};

export default CompanyKyc;
