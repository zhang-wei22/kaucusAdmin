// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   Building2,
//   Search,
//   Filter,
//   ChevronRight,
//   Eye,
// <<<<<<< HEAD
//   AlertCircle,
//   RotateCcw,
// } from "lucide-react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { StatusBadge, getStatusVariant } from "@/components/ui/status-badge";
// import type { BrokerUser } from "@/lib/mock-data";
// import { LIST_USERS } from "@/entities/user/api/userApi";
// import {
//   transformApiResponseArrayToBrokerUsers,
// } from "@/entities/user/lib/transformers";
// import {
//   validateApiUserResponseArray,
// } from "@/entities/user/lib/validators";
// =======
//   FileText,
//   CheckCircle,
//   XCircle,
//   Clock,
//   ExternalLink,
//   Image as ImageIcon,
//   X,
// } from "lucide-react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { StatusBadge, getStatusVariant } from "@/components/ui/status-badge";
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
// import { ConfirmationModal } from "@/components/ui/confirmation-modal";
// import { SideDrawer } from "@/components/ui/side-drawer";
// >>>>>>> 8aab76432b5e4ec8685197d5f711409721a16fc6

// // Entity types for companies with multiple licenses
// interface EntityLicense {
//   id: string;
//   licenseType: "broker" | "dealer" | "issuing_house" | "market_maker";
//   status: "pending" | "approved" | "rejected";
//   submittedDate: string;
//   reviewedDate?: string;
//   kycDocuments: KycDocument[];
// }

// interface KycDocument {
//   id: string;
//   name: string;
//   type: "image" | "pdf";
//   url: string;
//   status: "pending" | "approved" | "rejected";
//   uploadedAt: string;
// }

// interface Entity {
//   id: string;
//   companyName: string;
//   companyId: string;
//   email: string;
//   phone: string;
//   jurisdiction: string;
//   registrationDate: string;
//   licenses: EntityLicense[];
// }

// // Mock data for entities
// const mockEntities: Entity[] = [
//   {
//     id: "E001",
//     companyName: "Meridian Capital Group",
//     companyId: "CMP-001",
//     email: "legal@meridian.ng",
//     phone: "+234 1 234 5678",
//     jurisdiction: "Nigeria",
//     registrationDate: "2024-01-15",
//     licenses: [
//       {
//         id: "L001",
//         licenseType: "broker",
//         status: "approved",
//         submittedDate: "2024-01-10",
//         reviewedDate: "2024-01-20",
//         kycDocuments: [
//           {
//             id: "KYC001",
//             name: "Certificate of Incorporation",
//             type: "pdf",
//             url: "https://example.com/docs/cert.pdf",
//             status: "approved",
//             uploadedAt: "2024-01-10",
//           },
//           {
//             id: "KYC002",
//             name: "Director ID",
//             type: "image",
//             url: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400",
//             status: "approved",
//             uploadedAt: "2024-01-10",
//           },
//         ],
//       },
//       {
//         id: "L002",
//         licenseType: "dealer",
//         status: "pending",
//         submittedDate: "2025-01-15",
//         kycDocuments: [
//           {
//             id: "KYC003",
//             name: "Dealer Application Form",
//             type: "pdf",
//             url: "https://example.com/docs/dealer-app.pdf",
//             status: "pending",
//             uploadedAt: "2025-01-15",
//           },
//           {
//             id: "KYC004",
//             name: "Business License",
//             type: "image",
//             url: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400",
//             status: "pending",
//             uploadedAt: "2025-01-15",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     id: "E002",
//     companyName: "Atlas Financial Holdings",
//     companyId: "CMP-002",
//     email: "compliance@atlas.za",
//     phone: "+27 11 987 6543",
//     jurisdiction: "South Africa",
//     registrationDate: "2023-06-20",
//     licenses: [
//       {
//         id: "L003",
//         licenseType: "issuing_house",
//         status: "approved",
//         submittedDate: "2023-06-15",
//         reviewedDate: "2023-07-01",
//         kycDocuments: [
//           {
//             id: "KYC005",
//             name: "Company Registration",
//             type: "pdf",
//             url: "https://example.com/docs/company-reg.pdf",
//             status: "approved",
//             uploadedAt: "2023-06-15",
//           },
//         ],
//       },
//       {
//         id: "L004",
//         licenseType: "broker",
//         status: "pending",
//         submittedDate: "2025-01-20",
//         kycDocuments: [
//           {
//             id: "KYC006",
//             name: "Broker License Application",
//             type: "pdf",
//             url: "https://example.com/docs/broker-app.pdf",
//             status: "pending",
//             uploadedAt: "2025-01-20",
//           },
//           {
//             id: "KYC007",
//             name: "Financial Statements",
//             type: "pdf",
//             url: "https://example.com/docs/financials.pdf",
//             status: "pending",
//             uploadedAt: "2025-01-20",
//           },
//         ],
//       },
//       {
//         id: "L005",
//         licenseType: "market_maker",
//         status: "rejected",
//         submittedDate: "2024-11-01",
//         reviewedDate: "2024-11-15",
//         kycDocuments: [
//           {
//             id: "KYC008",
//             name: "Market Maker Application",
//             type: "pdf",
//             url: "https://example.com/docs/mm-app.pdf",
//             status: "rejected",
//             uploadedAt: "2024-11-01",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     id: "E003",
//     companyName: "Nile Trading Corp",
//     companyId: "CMP-003",
//     email: "admin@niletrading.eg",
//     phone: "+20 2 345 6789",
//     jurisdiction: "Egypt",
//     registrationDate: "2024-03-01",
//     licenses: [
//       {
//         id: "L006",
//         licenseType: "dealer",
//         status: "pending",
//         submittedDate: "2025-01-25",
//         kycDocuments: [
//           {
//             id: "KYC009",
//             name: "Trade License",
//             type: "image",
//             url: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400",
//             status: "pending",
//             uploadedAt: "2025-01-25",
//           },
//         ],
//       },
//     ],
//   },
// ];

// const getLicenseTypeLabel = (type: string) => {
//   const labels: Record<string, string> = {
//     broker: "Broker",
//     dealer: "Dealer",
//     issuing_house: "Issuing House",
//     market_maker: "Market Maker",
//   };
//   return labels[type] || type;
// };

// const getStatusIcon = (status: string) => {
//   switch (status) {
//     case "approved":
//       return <CheckCircle size={14} className="text-success" />;
//     case "rejected":
//       return <XCircle size={14} className="text-destructive" />;
//     default:
//       return <Clock size={14} className="text-warning" />;
//   }
// };

// export default function AllEntitiesPage() {
//   const [entities, setEntities] = useState<Entity[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedEntity, setSelectedEntity] = useState<Entity | null>(null);
//   const [selectedLicense, setSelectedLicense] = useState<EntityLicense | null>(
//     null,
//   );
//   const [selectedDoc, setSelectedDoc] = useState<KycDocument | null>(null);
//   const [showImagePreview, setShowImagePreview] = useState(false);
//   const [isDrawerOpen, setIsDrawerOpen] = useState(false);

//   // Approval modals
//   const [showApproveModal, setShowApproveModal] = useState(false);
//   const [docToApprove, setDocToApprove] = useState<KycDocument | null>(null);
//   const [isProcessing, setIsProcessing] = useState(false);

// <<<<<<< HEAD
//   const fetchUsers = async () => {
//     setIsLoading(true);
//     setError(null);
//     try {
//       const response = await LIST_USERS();
// =======
//   useEffect(() => {
//     const fetchData = async () => {
//       setIsLoading(true);
//       // Simulate API call
//       await new Promise((resolve) => setTimeout(resolve, 500));
//       setEntities(mockEntities);
//       setIsLoading(false);
//     };
// >>>>>>> 8aab76432b5e4ec8685197d5f711409721a16fc6

//       console.log("📡 Raw API Response:", response);

//       if (!validateApiUserResponseArray(response)) {
//         const errorMsg = "Invalid API response format - validation failed";
//         console.error(`❌ ${errorMsg}`);
//         console.error("Response data:", response);
//         throw new Error(errorMsg);
//       }

//       const transformedUsers = transformApiResponseArrayToBrokerUsers(response);
//       setUsers(transformedUsers);

//       console.log(
//         `✅ Users fetched successfully: ${transformedUsers.length} users loaded`,
//       );
//     } catch (err) {
//       const errorMessage =
//         err instanceof Error ? err.message : "Failed to fetch users";
//       setError(errorMessage);

//       console.error("❌ Failed to fetch users:", {
//         status: (err as any)?.response?.status,
//         message: errorMessage,
//         data: (err as any)?.response?.data,
//         fullError: err,
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const filteredEntities = entities.filter(
//     (entity) =>
//       entity.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       entity.companyId.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       entity.email.toLowerCase().includes(searchQuery.toLowerCase()),
//   );

// <<<<<<< HEAD
//   const totalBalance = users.reduce((acc, u) => acc + u.balance.available, 0);
//   const activeUsers = users.filter((u) => u.status === "active");
//   const pendingUsers = users.filter((u) => u.status === "pending");
// =======
//   // Stats
//   const totalLicenses = entities.reduce((acc, e) => acc + e.licenses.length, 0);
//   const pendingLicenses = entities.reduce(
//     (acc, e) => acc + e.licenses.filter((l) => l.status === "pending").length,
//     0,
//   );
//   const approvedLicenses = entities.reduce(
//     (acc, e) => acc + e.licenses.filter((l) => l.status === "approved").length,
//     0,
//   );

//   const handleEntityClick = (entity: Entity) => {
//     setSelectedEntity(entity);
//     setSelectedLicense(entity.licenses[0] || null);
//     setIsDrawerOpen(true);
//   };

//   const handleCloseDrawer = () => {
//     setIsDrawerOpen(false);
//   };

//   const handleDocumentClick = (doc: KycDocument) => {
//     if (doc.type === "image") {
//       setSelectedDoc(doc);
//       setShowImagePreview(true);
//     } else {
//       // Open PDF in new tab
//       window.open(doc.url, "_blank");
//     }
//   };

//   const handleApproveDoc = async () => {
//     if (!docToApprove) return;
//     setIsProcessing(true);
//     // Simulate API call
//     await new Promise((resolve) => setTimeout(resolve, 1000));
//     // Update local state
//     setEntities((prev) =>
//       prev.map((entity) => ({
//         ...entity,
//         licenses: entity.licenses.map((license) => ({
//           ...license,
//           kycDocuments: license.kycDocuments.map((doc) =>
//             doc.id === docToApprove.id
//               ? { ...doc, status: "approved" as const }
//               : doc,
//           ),
//         })),
//       })),
//     );
//     setIsProcessing(false);
//     setShowApproveModal(false);
//     setDocToApprove(null);
//   };
// >>>>>>> 8aab76432b5e4ec8685197d5f711409721a16fc6

//   if (isLoading) {
//     return (
//       <div className="flex items-center justify-center h-[60vh]">
//         <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
//       </div>
//     );
//   }

//   return (
//     <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
//       <div className="space-y-4">
//         <div className="flex items-center gap-2 text-sm text-muted-foreground">
//           <Link to="/" className="hover:text-foreground transition-colors">
//             Dashboard
//           </Link>
//           <ChevronRight size={14} />
//           <span className="text-foreground">All Entities</span>
//         </div>

//         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//           <div>
//             <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
//               <Building2 className="text-primary" />
//               All Entities
//             </h1>
//             <p className="text-muted-foreground mt-1">
//               View companies with one or more license applications
//             </p>
//           </div>
//         </div>
//       </div>

//       {error && (
//         <div className="flex items-start gap-3 p-4 bg-destructive/10 border border-destructive/30 rounded-lg">
//           <AlertCircle className="text-destructive flex-shrink-0 mt-0.5" size={20} />
//           <div className="flex-1">
//             <p className="text-sm font-medium text-destructive">{error}</p>
//             <p className="text-xs text-destructive/80 mt-1">
//               Please check your connection and try again.
//             </p>
//           </div>
//           <button
//             onClick={fetchUsers}
//             className="flex items-center gap-2 px-3 py-1.5 bg-destructive text-destructive-foreground rounded text-sm font-medium hover:bg-destructive/90 transition-colors flex-shrink-0"
//           >
//             <RotateCcw size={14} />
//             Retry
//           </button>
//         </div>
//       )}

//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         <Card className="hover-lift">
//           <CardContent className="p-4">
//             <div className="flex items-center gap-3">
//               <div className="p-2 rounded-lg bg-primary/10">
//                 <Building2 size={20} className="text-primary" />
//               </div>
//               <div>
//                 <p className="text-2xl font-bold text-foreground">
//                   {entities.length}
//                 </p>
//                 <p className="text-sm text-muted-foreground">Total Entities</p>
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//         <Card className="hover-lift">
//           <CardContent className="p-4">
//             <div className="flex items-center gap-3">
//               <div className="p-2 rounded-lg bg-accent">
//                 <FileText size={20} className="text-primary" />
//               </div>
//               <div>
//                 <p className="text-2xl font-bold text-foreground">
//                   {totalLicenses}
//                 </p>
//                 <p className="text-sm text-muted-foreground">Total Licenses</p>
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//         <Card className="hover-lift">
//           <CardContent className="p-4">
//             <div className="flex items-center gap-3">
//               <div className="p-2 rounded-lg bg-warning/10">
//                 <Clock size={20} className="text-warning" />
//               </div>
//               <div>
//                 <p className="text-2xl font-bold text-foreground">
//                   {pendingLicenses}
//                 </p>
//                 <p className="text-sm text-muted-foreground">Pending</p>
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//         <Card className="hover-lift">
//           <CardContent className="p-4">
//             <div className="flex items-center gap-3">
//               <div className="p-2 rounded-lg bg-success/10">
//                 <CheckCircle size={20} className="text-success" />
//               </div>
//               <div>
//                 <p className="text-2xl font-bold text-foreground">
//                   {approvedLicenses}
//                 </p>
//                 <p className="text-sm text-muted-foreground">Approved</p>
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       <div className="flex flex-col sm:flex-row gap-3">
//         <div className="relative flex-1 max-w-md">
//           <Search
//             className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
//             size={18}
//           />
//           <input
//             type="text"
//             placeholder="Search by company name, ID, or email..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
//           />
//         </div>
//         <button className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
//           <Filter size={16} />
//           Filters
//         </button>
//       </div>

// <<<<<<< HEAD
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         <Card className="lg:col-span-2">
//           <CardHeader>
//             <CardTitle className="text-lg">
//               Users ({filteredUsers.length})
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             {filteredUsers.length === 0 ? (
//               <div className="text-center py-12">
//                 <Users
//                   className="mx-auto text-muted-foreground mb-4"
//                   size={48}
//                 />
//                 <p className="text-muted-foreground">No users found</p>
//               </div>
//             ) : (
//               <div className={`overflow-x-auto ${isLoading ? "opacity-50 pointer-events-none" : ""}`}>
//                 <table className="w-full">
//                   <thead>
//                     <tr className="border-b border-border">
//                       <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
//                         User
//                       </th>
//                       <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
//                         NA Number
//                       </th>
//                       <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
//                         Broker
//                       </th>
//                       <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
//                         Balance
//                       </th>
//                       <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
//                         Status
//                       </th>
//                       <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
//                         Actions
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {filteredUsers.map((user) => (
//                       <tr
//                         key={user.id}
//                         className={`border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer ${selectedUser?.id === user.id ? "bg-accent" : ""
//                           }`}
//                         onClick={() => setSelectedUser(user)}
//                       >
//                         <td className="py-4 px-4">
//                           <div>
//                             <p className="font-medium text-foreground">
//                               {user.username || "N/A"}
//                             </p>
//                             <p className="text-sm text-muted-foreground">
//                               {user.email}
//                             </p>
//                           </div>
//                         </td>
//                         <td className="py-4 px-4 text-sm font-mono">
//                           {user.KaucusNumber}
//                         </td>
//                         <td className="py-4 px-4">
//                           <div className="flex items-center gap-2">
//                             <Building2
//                               size={14}
//                               className="text-muted-foreground"
//                             />
//                             <span className="text-sm">{user.brokerName}</span>
//                           </div>
//                         </td>
//                         <td className="py-4 px-4 font-medium">
//                           ${user.balance.available.toLocaleString()}
//                         </td>
//                         <td className="py-4 px-4">
//                           <StatusBadge
//                             variant={getStatusVariant(user.status)}
//                             dot
//                           >
//                             {user.status}
//                           </StatusBadge>
//                         </td>
//                         <td className="py-4 px-4">
//                           <button
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               setSelectedUser(user);
//                             }}
//                             className="p-2 hover:bg-muted rounded-lg transition-colors"
//                           >
//                             <Eye size={16} className="text-muted-foreground" />
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader>
//             <CardTitle className="text-lg">User Details</CardTitle>
//           </CardHeader>
//           <CardContent>
//             {!selectedUser ? (
//               <div className="text-center py-12">
//                 <Users
//                   className="mx-auto text-muted-foreground mb-4"
//                   size={48}
//                 />
//                 <p className="text-muted-foreground">
//                   Select a user to view details
//                 </p>
//               </div>
//             ) : (
//               <div className="space-y-6">
//                 <div className="space-y-3">
//                   <h3 className="font-medium text-foreground">
//                     Basic Information
//                   </h3>
//                   <div className="space-y-2 text-sm">
//                     <div className="flex justify-between">
//                       <span className="text-muted-foreground">First Name</span>
//                       <span className="font-medium">
//                         {selectedUser.firstName || "N/A"}
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-muted-foreground">Last Name</span>
//                       <span className="font-medium">
//                         {selectedUser.lastName || "N/A"}
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-muted-foreground">Username</span>
//                       <span className="font-medium">
//                         {selectedUser.username || "N/A"}
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-muted-foreground">Email</span>
//                       <span className="font-medium truncate ml-2">
//                         {selectedUser.email}
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-muted-foreground">Phone</span>
//                       <span className="font-medium">
//                         {selectedUser.phone || "N/A"}
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-muted-foreground">KYC Level</span>
//                       <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded">
//                         Level {selectedUser.kycLevel}
//                       </span>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="space-y-3">
//                   <h3 className="font-medium text-foreground">
//                     Platform Details
//                   </h3>
//                   <div className="space-y-2 text-sm">
//                     <div className="flex justify-between">
//                       <span className="text-muted-foreground">NA Number</span>
//                       <span className="font-mono text-xs">
//                         {selectedUser.KaucusNumber}
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-muted-foreground">
//                         Account Number
//                       </span>
//                       <span className="font-mono text-xs">
//                         {selectedUser.accountNumber}
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-muted-foreground">Broker</span>
//                       <span className="font-medium">
//                         {selectedUser.brokerName}
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-muted-foreground">Broker ID</span>
//                       <span className="font-mono text-xs">
//                         {selectedUser.brokerId}
//                       </span>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="space-y-3">
//                   <h3 className="font-medium text-foreground">
//                     Account Balance
//                   </h3>
//                   <div className="p-4 bg-muted/50 rounded-lg">
//                     <div className="flex justify-between items-center mb-2">
//                       <span className="text-sm text-muted-foreground">
//                         Available
//                       </span>
//                       <span className="text-xl font-bold text-foreground">
//                         ${selectedUser.balance.available.toLocaleString()}
//                       </span>
//                     </div>
//                     {selectedUser.balance.pending > 0 && (
//                       <div className="flex justify-between items-center">
//                         <span className="text-sm text-muted-foreground">
//                           Pending
//                         </span>
//                         <span className="text-sm font-medium text-warning">
//                           +${selectedUser.balance.pending.toLocaleString()}
//                         </span>
// =======
//       {/* Entities Grid */}
//       <Card>
//         <CardHeader>
//           <CardTitle className="text-lg">
//             Entities ({filteredEntities.length})
//           </CardTitle>
//         </CardHeader>
//         <CardContent>
//           {filteredEntities.length === 0 ? (
//             <div className="text-center py-12">
//               <Building2
//                 className="mx-auto text-muted-foreground mb-4"
//                 size={48}
//               />
//               <p className="text-muted-foreground">No entities found</p>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
//               {filteredEntities.map((entity) => (
//                 <div
//                   key={entity.id}
//                   onClick={() => handleEntityClick(entity)}
//                   className="p-4 border border-border rounded-xl cursor-pointer transition-all hover:border-primary/50 hover:shadow-md"
//                 >
//                   <div className="flex items-start justify-between gap-4">
//                     <div className="flex items-start gap-3">
//                       <div className="p-2 rounded-lg bg-primary/10">
//                         <Building2 size={20} className="text-primary" />
//                       </div>
//                       <div>
//                         <h3 className="font-semibold text-foreground">
//                           {entity.companyName}
//                         </h3>
//                         <p className="text-sm text-muted-foreground">
//                           {entity.companyId} • {entity.jurisdiction}
//                         </p>
// >>>>>>> 8aab76432b5e4ec8685197d5f711409721a16fc6
//                       </div>
//                     </div>
//                     <Eye size={18} className="text-muted-foreground" />
//                   </div>

//                   {/* License Pills */}
//                   <div className="flex flex-wrap gap-2 mt-3">
//                     {entity.licenses.map((license) => (
//                       <div
//                         key={license.id}
//                         className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium border ${
//                           license.status === "approved"
//                             ? "bg-success/10 text-success border-success/20"
//                             : license.status === "rejected"
//                               ? "bg-destructive/10 text-destructive border-destructive/20"
//                               : "bg-warning/10 text-warning border-warning/20"
//                         }`}
//                       >
//                         {getStatusIcon(license.status)}
//                         {getLicenseTypeLabel(license.licenseType)}
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </CardContent>
//       </Card>

// <<<<<<< HEAD
//                 <div className="space-y-3">
//                   <h3 className="font-medium text-foreground">Activity</h3>
//                   <div className="space-y-2 text-sm">
//                     <div className="flex justify-between">
//                       <span className="text-muted-foreground">Joined</span>
//                       <span className="font-medium">
//                         {new Date(selectedUser.createdAt).toLocaleDateString()}
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-muted-foreground">Last Login</span>
//                       <span className="font-medium">
//                         {new Date(selectedUser.lastLogin).toLocaleDateString()}
//                       </span>
//                     </div>
//                   </div>
// =======
//       {/* Entity Detail Side Drawer */}
//       <SideDrawer
//         isOpen={isDrawerOpen}
//         onClose={handleCloseDrawer}
//         title={selectedEntity?.companyName || "Entity Details"}
//         subtitle={selectedEntity?.companyId}
//         width="xl"
//       >
//         {selectedEntity && (
//           <div className="p-0 space-y-6">
//             {/* Company Info */}
//             <div className="space-y-3">
//               <h3 className="font-medium text-foreground">
//                 Company Information
//               </h3>
//               <div className="grid grid-cols-2 gap-4 text-sm">
//                 <div>
//                   <span className="text-muted-foreground">Email</span>
//                   <p className="font-medium mt-1">{selectedEntity.email}</p>
//                 </div>
//                 <div>
//                   <span className="text-muted-foreground">Phone</span>
//                   <p className="font-medium mt-1">{selectedEntity.phone}</p>
//                 </div>
//                 <div>
//                   <span className="text-muted-foreground">Jurisdiction</span>
//                   <p className="font-medium mt-1">
//                     {selectedEntity.jurisdiction}
//                   </p>
//                 </div>
//                 <div>
//                   <span className="text-muted-foreground">Registered</span>
//                   <p className="font-medium mt-1">
//                     {selectedEntity.registrationDate}
//                   </p>
// >>>>>>> 8aab76432b5e4ec8685197d5f711409721a16fc6
//                 </div>
//               </div>
//             </div>

//             {/* License Tabs */}
//             <div className="space-y-3">
//               <h3 className="font-medium text-foreground">
//                 Licenses ({selectedEntity.licenses.length})
//               </h3>
//               <Tabs
//                 defaultValue={selectedEntity.licenses[0]?.id || ""}
//                 value={selectedLicense?.id || selectedEntity.licenses[0]?.id}
//                 onValueChange={(val) => {
//                   const license = selectedEntity.licenses.find(
//                     (l) => l.id === val,
//                   );
//                   setSelectedLicense(license || null);
//                 }}
//               >
//                 <TabsList className="w-full flex flex-wrap gap-1">
//                   {selectedEntity.licenses.map((license) => (
//                     <TabsTrigger
//                       key={license.id}
//                       value={license.id}
//                       className="text-xs"
//                     >
//                       {getLicenseTypeLabel(license.licenseType)}
//                     </TabsTrigger>
//                   ))}
//                 </TabsList>

//                 {selectedEntity.licenses.map((license) => (
//                   <TabsContent key={license.id} value={license.id}>
//                     <div className="space-y-4 pt-4">
//                       {/* License Status */}
//                       <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
//                         <span className="text-sm text-muted-foreground">
//                           Status
//                         </span>
//                         <StatusBadge
//                           variant={getStatusVariant(license.status)}
//                           dot
//                         >
//                           {license.status}
//                         </StatusBadge>
//                       </div>

//                       {/* License Dates */}
//                       <div className="grid grid-cols-2 gap-4 text-sm">
//                         <div>
//                           <span className="text-muted-foreground">
//                             Submitted
//                           </span>
//                           <p className="font-medium mt-1">
//                             {license.submittedDate}
//                           </p>
//                         </div>
//                         {license.reviewedDate && (
//                           <div>
//                             <span className="text-muted-foreground">
//                               Reviewed
//                             </span>
//                             <p className="font-medium mt-1">
//                               {license.reviewedDate}
//                             </p>
//                           </div>
//                         )}
//                       </div>

//                       {/* KYC Documents */}
//                       <div className="space-y-2">
//                         <h4 className="text-sm font-medium text-foreground">
//                           KYC Documents
//                         </h4>
//                         {license.kycDocuments.map((doc) => (
//                           <div
//                             key={doc.id}
//                             className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
//                           >
//                             <div className="flex items-center gap-2">
//                               {doc.type === "image" ? (
//                                 <ImageIcon size={16} className="text-primary" />
//                               ) : (
//                                 <FileText size={16} className="text-primary" />
//                               )}
//                               <div>
//                                 <p className="text-sm font-medium">
//                                   {doc.name}
//                                 </p>
//                                 <p className="text-xs text-muted-foreground">
//                                   {doc.type.toUpperCase()} • {doc.uploadedAt}
//                                 </p>
//                               </div>
//                             </div>
//                             <div className="flex items-center gap-2">
//                               <StatusBadge
//                                 variant={getStatusVariant(doc.status)}
//                               >
//                                 {doc.status}
//                               </StatusBadge>
//                               <button
//                                 onClick={() => handleDocumentClick(doc)}
//                                 className="p-1.5 hover:bg-muted rounded-lg transition-colors"
//                                 title="View document"
//                               >
//                                 <ExternalLink size={14} />
//                               </button>
//                               {doc.status === "pending" && (
//                                 <button
//                                   onClick={() => {
//                                     setDocToApprove(doc);
//                                     setShowApproveModal(true);
//                                   }}
//                                   className="px-2 py-1 bg-success text-success-foreground text-xs rounded-md hover:bg-success/90 transition-colors"
//                                 >
//                                   Approve
//                                 </button>
//                               )}
//                             </div>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   </TabsContent>
//                 ))}
//               </Tabs>
//             </div>
//           </div>
//         )}
//       </SideDrawer>

//       {/* Image Preview Modal */}
//       {showImagePreview && selectedDoc && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4">
//           <div className="relative max-w-4xl w-full">
//             <button
//               onClick={() => {
//                 setShowImagePreview(false);
//                 setSelectedDoc(null);
//               }}
//               className="absolute -top-10 right-0 p-2 text-white hover:text-white/70 transition-colors"
//             >
//               <X size={24} />
//             </button>
//             <img
//               src={selectedDoc.url}
//               alt={selectedDoc.name}
//               className="w-full h-auto rounded-xl"
//             />
//             <p className="text-center text-white mt-4 text-sm">
//               {selectedDoc.name}
//             </p>
//           </div>
//         </div>
//       )}

//       {/* Approve Document Modal */}
//       <ConfirmationModal
//         isOpen={showApproveModal}
//         onClose={() => {
//           setShowApproveModal(false);
//           setDocToApprove(null);
//         }}
//         onConfirm={handleApproveDoc}
//         title="Approve KYC Document"
//         message={`Are you sure you want to approve "${docToApprove?.name}"? This action cannot be undone.`}
//         confirmText="Approve Document"
//         isLoading={isProcessing}
//         type="approve"
//       />
//     </div>
//   );
// }
