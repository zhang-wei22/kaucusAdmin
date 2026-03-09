import React from "react";
import ApiClient from "@/exchange/client";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
    ArrowLeft,
    FileText,
    Download,
    BarChart3,
    Clock,
    CheckCircle,
    PlayCircle,
    PauseCircle,
    Building2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ShimmerPage } from "@/components/ui/shimmer";

// const MOCK_SECURITY = 
//     {

//         "id": 79,

//         "form_id": 95,

//         "issuer_id": 74,

//         "security_type": "Debt",

//         "issuer_type": "Gov",

//         "market_type": "Private",

//         "offering_type": "PRIMARY",

//         "status": "approved",

//         "code": "B-48415-LASG-2030",

//         "symbol": "LASG-2030",

//         "listing_reference": "",

//         "admission_date": null,

//         "created_at": "2026-02-25T16:39:52.743061Z",

//         "updated_at": "2026-02-25T16:52:20.586368Z",

//         "issuer": {

//             "id": 74,

//             "form_id": 95,

//             "member_id": 9176,

//             "legal_name": "Lagos State Government",

//             "brand_name": "Lagos State Government",

//             "country_of_incorporation": "Nigeria",

//             "date_of_incorporation": "2026-02-25T00:00:00Z",

//             "registration_number": "RC-3948283",

//             "logo_url": "https://cdns.cubeapp.org/api/storage/8005a4ea-6f30-4921-ad52-8cb044290130",

//             "registered_address": "Nigeria",

//             "sector": "Public Administration",

//             "brief_description": "Sovereign Debt",

//             "website": "www.google.com",

//             "created_at": "2026-02-25T16:39:52.739992Z",

//             "updated_at": "2026-02-25T16:39:52.739992Z"

//         },

//         "debt": {

//             "id": 40,

//             "security_id": 79,

//             "debt_type": "bond",

//             "coupon_type": "InflationLinked",

//             "percentage_discount": null,

//             "coupon_rate": null,

//             "duration_type": null,

//             "floating_reference_rate": null,

//             "index_reference_rate": null,

//             "debt_amount": 12190766864,

//             "total_par": 12190766864,

//             "maturity_date": "2026-06-11T00:00:00Z",

//             "is_callable": true,

//             "is_convertible": false,

//             "is_secondary_market": true,

//             "has_underwriter": false,

//             "credit_score": "A"

//         },

//         "ieo": {

//             "id": 6,

//             "security_id": 79,

//             "currency_id": "NGN",

//             "main_payment_currency": "NGN",

//             "price": "1",

//             "min_amount": "921545",

//             "origin_quantity": "1",

//             "executed_quantity": "0",

//             "limit_per_user": "1",

//             "state": "enabled",

//             "start_time": "2026-01-31T00:00:00Z",

//             "end_time": "2027-03-11T00:00:00Z",

//             "data": "{}",

//             "banner_url": "",

//             "created_at": "2026-02-25T16:52:20.592199Z",

//             "updated_at": "2026-02-25T16:52:20.592199Z"

//         },

//         "about": {

//             "id": 52,

//             "security_id": 79,

//             "title": "Right-sized optimizing moderator",

//             "sub_title": "enable impactful relationships",

//             "description": "Environment accept according set then boy your. Fall talk wife head career speak. Change next next second. Outside leave lead population middle. My must we your director.",

//             "key_highlights": "[\"Nation type similar already full.\", \"Indicate body ball.\", \"Economy middle half way box.\"]",

//             "created_at": "2026-02-25T16:39:52.745067Z",

//             "updated_at": "2026-02-25T16:39:52.745067Z"

//         },

//         "audit": {

//             "id": 36,

//             "security_id": 79,

//             "has_financial_audit": false,

//             "years_covered": null,

//             "auditor_name": null,

//             "audited_docs_url": null

//         },

//         "documents": {

//             "id": 35,

//             "security_id": 79,

//             "certificate_of_incorporation_url": "https://cdns.cubeapp.org/api/storage/adb8ea0f-45db-475b-acb6-8c1274459f3b",

//             "memorandum_articles_url": "https://cdns.cubeapp.org/api/storage/3788e109-2c34-4ec0-81bc-cd23997e1730",

//             "board_resolution_url": "https://cdns.cubeapp.org/api/storage/24cce038-372f-496f-8768-7c8f54aab141",

//             "audited_docs_url": "",

//             "legal_opinion_url": "https://cdns.cubeapp.org/api/storage/504e1ae5-aa95-401e-8625-5ea59d002119",

//             "due_diligence_report_url": "https://cdns.cubeapp.org/api/storage/613a527f-016d-4412-bee9-c4150d8c4801",

//             "credit_rating_letter_url": ""

//         },

//         "legal": {

//             "id": 34,

//             "security_id": 79,

//             "has_shareholders_agreement": true,

//             "shareholders_agreement_url": "https://cdns.cubeapp.org/api/storage/ab803cda-c98b-4e23-9de9-806c568ac2b4",

//             "pending_litigation": false,

//             "regulatory_sanction": false,

//             "kyc_completed": true

//         },

//         "declarations": [

//             {

//                 "id": 27,

//                 "security_id": 79,

//                 "declaration_accepted": true,

//                 "declared_at": "2026-02-25T16:39:52.756099Z"

//             }

//         ],

//         "boards": [

//             {

//                 "id": 37,

//                 "security_id": 79,

//                 "name": "Richard Chan",

//                 "picture_url": "https://cdns.cubeapp.org/api/storage/6e555931-6cee-4048-80e7-a7400fc1230d",

//                 "role": "Chairman",

//                 "nationality": "Nigerian",

//                 "appointment_date": "2026-02-18T00:00:00Z"

//             }

//         ],

//         "management": [

//             {

//                 "id": 35,

//                 "security_id": 79,

//                 "name": "Katelyn Luna MD",

//                 "picture_url": "https://cdns.cubeapp.org/api/storage/63c95d26-618b-4b09-91fa-6ea1a2f95c80",

//                 "position": "Chief Executive Officer",

//                 "experience": "Over 20 years experience in Nigerian financial markets",

//                 "appointment_date": null

//             }

//         ]

//     }

export default function OffersDetailsPage() {
    const { code } = useParams<{ code: string }>();
    const [securities, setSecurities] = useState<any[]>([]);
    const [selectedSecurity, setSelectedSecurity] = useState<any | null>(null);
    // const [selectedSecurity, setSelectedSecurity] = useState<any | null>(MOCK_SECURITY);
    const [activeTab, setActiveTab] = useState<string>("overview");
    const [isLoading, setIsLoading] = useState(false);

    const [approving, setApproving] = useState(false);
    const [rejecting, setRejecting] = useState(false);

    // helper to prettify keys: replace underscores with spaces, capitalize each word
    const formatLabel = (key: string) =>
        key
            .split("_")
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
            .join(" ");

    // determine whether to skip a key (ignore id segments but not words like 'idealogy')
    const shouldSkipKey = (key: string) => {
        // match 'id' as its own segment between start/end or underscores
        return /(^|_)id(_|$)/i.test(key);
    };

    // format values: detect dates and integers normally
    const formatValue = (val: any): string => {
        if (typeof val === "string") {
            const d = new Date(val);
            if (!isNaN(d.getTime())) {
                // format as "17th March 2029"
                const day = d.getDate();
                const daySuffix =
                    day % 10 === 1 && day !== 11
                        ? "st"
                        : day % 10 === 2 && day !== 12
                            ? "nd"
                            : day % 10 === 3 && day !== 13
                                ? "rd"
                                : "th";
                const month = d.toLocaleString("en-US", { month: "long" });
                const year = d.getFullYear();
                return `${day}${daySuffix} ${month} ${year}`;
            }
        }
        return String(val);
    };

    const safeTitle = (s?: string) => {
        if (!s || typeof s !== "string") return "—";
        return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
    };

    const tryParseJSON = (v: any) => {
        if (typeof v !== "string") return v;
        try {
            const parsed = JSON.parse(v);
            return parsed;
        } catch (e) {
            return v;
        }
    };

    // detect keys likely containing image URLs
    const isImageKey = (k: string) => /picture|logo/i.test(k);

    // compute tab keys each render when selectedSecurity changes
    const tabKeys: string[] = [];
    if (selectedSecurity) {
        const objKeys = Object.keys(selectedSecurity).filter((k) => {
            const v = selectedSecurity[k];
            return v && typeof v === "object";
        });
        // always show overview tab first
        tabKeys.push("overview");
        objKeys.forEach((k) => {
            if (k !== "overview") tabKeys.push(k);
        });
    }

    // ensure active tab exists, default to overview if not
    useEffect(() => {
        if (selectedSecurity && !tabKeys.includes(activeTab)) {
            setActiveTab("overview");
        }
    }, [tabKeys.length, activeTab, selectedSecurity]);

    // recursive render helper for non-overview tabs
    const renderDetails = (data: any): React.ReactNode => {
        if (Array.isArray(data)) {
            // array of primitives
            if (data.length === 0 || data.every((i) => ["string", "number", "boolean"].includes(typeof i))) {
                return (
                    <ul className="list-disc pl-5">
                        {data.map((item, idx) => (
                            <li key={idx} className="text-sm text-foreground">
                                {formatValue(item)}
                            </li>
                        ))}
                    </ul>
                );
            }

            // array of objects
            return (
                <div className="space-y-3">
                    {data.map((item, idx) => (
                        <div key={idx} className="p-3 bg-muted/30 rounded-lg shadow-sm">
                            <div className="mb-2">
                                <p className="text-sm text-muted-foreground">Item {idx + 1}</p>
                            </div>
                            {renderDetails(item)}
                        </div>
                    ))}
                </div>
            );
        }
        if (data && typeof data === "object") {
            return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(data)
                        .filter(([k]) => !shouldSkipKey(k))
                        .map(([k, v]) => {
                            const parsed = tryParseJSON(v);
                            const isPrimitive = parsed == null || ["string", "number", "boolean"].includes(typeof parsed);
                            const imageKey = isImageKey(k) && typeof parsed === "string" && parsed;
                            return (
                                <div key={k} className="p-3 bg-muted/30 rounded-lg">
                                    <p className="text-sm text-muted-foreground mb-1">{formatLabel(k)}</p>
                                    {imageKey ? (
                                        <a href={parsed} target="_blank" rel="noopener noreferrer" className="inline-block">
                                            <img src={parsed} alt={formatLabel(k)} className="w-28 h-28 object-cover rounded-md shadow-sm" />
                                        </a>
                                    ) : isPrimitive ? (
                                        <p className="text-sm text-foreground">{formatValue(parsed)}</p>
                                    ) : (
                                        <div className="mt-2">{renderDetails(parsed)}</div>
                                    )}
                                </div>
                            );
                        })}
                </div>
            );
        }
        return <span className="text-sm text-foreground">{String(data)}</span>;
    };

    useEffect(() => {
        const fetch = async () => {
            if (!code) return;
            setIsLoading(true);
            try {
                const { data: res } = await new ApiClient("broker").get(
                    `/admin/company/issuing-houses/securities/${code}`,
                );

                // API sometimes returns { data: { ... } } or directly the object/array.
                const payload = res && (res.data ?? res);

                if (Array.isArray(payload)) {
                    setSecurities(payload);
                    const found = payload.find((s: any) => s.code === code) || payload[0] || null;
                    setSelectedSecurity(found);
                } else if (payload && typeof payload === "object") {
                    setSecurities([payload]);
                    setSelectedSecurity(payload);
                } else {
                    setSecurities([]);
                    setSelectedSecurity(null);
                }
            } catch (error) {
                console.error(error);
                setSecurities([]);
                setSelectedSecurity(null);
            } finally {
                setIsLoading(false);
            }
        };
        fetch();
    }, [code]);

    const handleApprove = async () => {
        if (!selectedSecurity?.id) return;

        try {
            setApproving(true);

            await new ApiClient("broker").post(
                `/admin/company/institutions/securities/${selectedSecurity.id}/approve`
            );

            setSelectedSecurity((prev: any) =>
                prev ? { ...prev, status: "approved" } : prev
            );
        } catch (error) {
            console.error(error);
        } finally {
            setApproving(false);
        }
    };

    const handleDecline = async () => {
        if (!selectedSecurity?.id) return;

        try {
            setRejecting(true);
            await new ApiClient("broker").post(
                `/admin/company/institutions/securities/${selectedSecurity.id}/status`,
                {
                    status: "declined",
                }
            );

            setSelectedSecurity((prev: any) =>
                prev ? { ...prev, status: "declined" } : prev
            );
        } catch (error) {
            console.error(error);
        } finally {
            setRejecting(false);
        }
    };

    if (!code) return null;

    if (isLoading && !selectedSecurity) {
        return <ShimmerPage />;
    }

    return (
        <div className="p-6 lg:p-8 space-y-6 mx-auto">
            <div className="space-y-4">
                <div className="flex items-start gap-4">
                    <div className="p-4 rounded-xl bg-primary/10">
                        <Building2 size={32} className="text-primary" />
                    </div>
                    <div className="flex flex-col md:flex-row justify-between md:items-center w-full ">
                        <div>
                            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground">
                                {selectedSecurity?.name}
                            </h1>
                            <p className="text-sm text-muted-foreground mt-2">
                                {selectedSecurity?.issuer?.legal_name || "Offer details"}
                            </p>
                        </div>
                        {selectedSecurity?.status === "submitted" && (
                            <div className="flex justify-end md:justify-start items-center gap-3 mt-4 md:mt-0 w-full md:w-auto">
                                <button
                                    className="px-4 py-2 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700 transition-colors disabled:opacity-50"
                                    onClick={handleApprove}
                                    disabled={approving || rejecting}
                                >
                                    {approving ? "Approving..." : "Approve"}
                                </button>

                                <button
                                    className="px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition-colors disabled:opacity-50"
                                    onClick={handleDecline}
                                    disabled={approving || rejecting}
                                >
                                    {rejecting ? "Rejecting..." : "Reject"}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Top cards: security type, market type, offering type, status */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="hover-lift">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-warning/10">
                                <Clock size={20} className="text-warning" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground mb-1">Security Type</p>
                                <p className="text-xl font-semibold text-foreground">{selectedSecurity?.security_type || selectedSecurity?.debt?.debt_type || '—'}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="hover-lift">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-success/10">
                                <PlayCircle size={20} className="text-success" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground mb-1">Market Type</p>
                                <p className="text-xl font-semibold text-foreground">{selectedSecurity?.market_type || '—'}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="hover-lift">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-primary/10">
                                <CheckCircle size={20} className="text-primary" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground mb-1">Offering Type</p>
                                <p className="text-xl font-semibold text-foreground">{selectedSecurity?.offering_type.charAt(0).toUpperCase() + selectedSecurity?.offering_type.slice(1).toLowerCase() || '—'}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="hover-lift">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-accent">
                                <FileText size={20} className="text-primary" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground mb-1">Status</p>
                                <p className="text-xl font-semibold text-foreground">{selectedSecurity?.status.charAt(0).toUpperCase() + selectedSecurity?.status.slice(1).toLowerCase() || '—'}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Tabs: dynamic from sub-objects of the selected security */}
            <div>
                {!selectedSecurity ? (
                    <div className="text-center py-12">
                        <p className="text-muted-foreground">{isLoading ? 'Loading...' : 'No security found'}</p>
                    </div>
                ) : (
                    <Tabs defaultValue={activeTab} value={activeTab} onValueChange={setActiveTab}>
                        <TabsList className="w-full flex flex-wrap gap-2 overflow-x-auto">
                            {tabKeys.map((k) => (
                                <TabsTrigger key={k} value={k} className="whitespace-nowrap">
                                    {formatLabel(k)}
                                </TabsTrigger>
                            ))}
                        </TabsList>

                        {tabKeys.map((k) => (
                            <TabsContent key={k} value={k}>
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-lg">{formatLabel(k)}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {k === "overview" ? (
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {Object.entries(selectedSecurity)
                                                    .filter(([key, value]) =>
                                                        !shouldSkipKey(key) &&
                                                        (value == null || ["string", "number", "boolean"].includes(typeof value))
                                                    )
                                                    .map(([key, value]) => (
                                                        <div key={key} className="p-3 bg-muted/30 rounded-lg">
                                                            <span className="text-sm text-muted-foreground block mb-2">
                                                                {formatLabel(key)}
                                                            </span>
                                                            {isImageKey(key) && typeof value === "string" ? (
                                                                <a href={value} target="_blank" rel="noopener noreferrer" className="inline-block">
                                                                    <img src={value} alt={formatLabel(key)} className="w-28 h-28 object-cover rounded-md shadow-sm" />
                                                                </a>
                                                            ) : (
                                                                <span className="font-medium text-foreground">
                                                                    {formatValue(value) || "—"}
                                                                </span>
                                                            )}
                                                        </div>
                                                    ))}
                                            </div>
                                        ) : k === "documents" && selectedSecurity.documents ? (
                                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                                {Object.entries<any>(selectedSecurity.documents)
                                                    .filter(([, url]) => typeof url === "string" && url)
                                                    .map(([key, url]) => {
                                                        const name = formatLabel(key.replace(/_url$/, ""));
                                                        return (
                                                            <a
                                                                key={key}
                                                                href={url}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="group flex items-center justify-between gap-2 p-3 bg-muted/30 rounded-lg shadow-sm hover:shadow-md hover:bg-muted transition-colors"
                                                            >
                                                                <div className="flex items-center gap-2">
                                                                    <FileText className="text-primary transition-colors" />
                                                                    <span className="font-medium text-foreground">
                                                                        {name}
                                                                    </span>
                                                                </div>
                                                                <Download className="text-muted-foreground transition-colors" />
                                                            </a>
                                                        );
                                                    })}
                                            </div>
                                        ) : (
                                            <div className="mt-2">
                                                {renderDetails(selectedSecurity[k])}
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        ))}
                    </Tabs>
                )}
            </div>
        </div>
    );
}
