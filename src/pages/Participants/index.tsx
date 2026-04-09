/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Building2, Search, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  StatusBadge,
  getStatusVariant,
  // getParticipantTypeLabel,
  // getLicenseStatusLabel,
} from "@/components/ui/status-badge";
import { mockApi } from "@/lib/mock-data";
import { LIST_BROKER_INSTITUTIONS } from "@/features/brokerDetail";
import { LIST_ISSUING_HOUSES } from "@/features/issuingHouseDetail";
import { DEALERS_LIST } from "@/features/dealers/lib/DealersApi";
import type { ApiParticipant } from "@/types/ApiParticipant";
import type { Dealer } from "@/features/dealers/lib/dealers.types";

const participantTypeMap: Record<string, string> = {
  brokers: "broker",
  "issuing-houses": "issuing_house",
  dealers: "dealer",
  "market-makers": "market_maker",
};

export default function ParticipantsPage() {
  const { type } = useParams<{ type: string }>();
  const navigate = useNavigate();
  const [participants, setParticipants] = useState<ApiParticipant[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const participantType = type ? participantTypeMap[type] : undefined;
  const pageTitle = type
    ? type === "issuing-houses"
      ? "Issuing Mode"
      : type
          .split("-")
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(" ")
    : "All Participants";

  useEffect(() => {
    const fetchParticipants = async () => {
      setIsLoading(true);
      try {
        // Use API for brokers and issuing houses, mock data for others
        if (type === "brokers") {
          const data = await LIST_BROKER_INSTITUTIONS();
          setParticipants(data || []);
        } else if (type === "issuing-houses") {
          const data = await LIST_ISSUING_HOUSES();
          setParticipants(data || []);
        } else if (type === "dealers") {
          const response = await DEALERS_LIST({ page: 1, limit: 20 } as any);
          // Transform Dealer[] to ApiParticipant[]
          const dealers = Array.isArray(response)
            ? response
            : (response as any)?.data || [];
          const transformedDealers: ApiParticipant[] = dealers.map(
            (dealer: Dealer) => ({
              id: dealer.id,
              name: dealer.name,
              jurisdiction: dealer.jurisdiction,
              status: dealer.status as
                | "pending"
                | "approved"
                | "rejected"
                | "suspended"
                | "active",
              type: dealer.type,
              updated_at: dealer.updated_at,
              created_at: dealer.created_at,
              member_id: dealer.member_id,
              kyc: dealer.kyc
                ? {
                    id: dealer.kyc.id,
                    legal_name: dealer.kyc.legal_name,
                    license_id: null, // Set license_id to null as requested
                    regulatory_body: dealer.kyc.regulatory_body,
                    verification_status: dealer.kyc.verification_status,
                    document_url: dealer.kyc.document_url,
                    verified_at: dealer.kyc.verified_at,
                    document_kyc_type: dealer.kyc.document_kyc_type,
                  }
                : undefined,
              address: dealer.address,
              contact_email: dealer.contact_email,
              contact_phone: dealer.contact_phone,
              registration_number: dealer.registration_number,
              website: dealer.website,
            }),
          );
          setParticipants(transformedDealers);
        } else if (type === "market-makers") {
          const response = await mockApi.getParticipants(participantType);
          // Transform mock market maker data to ApiParticipant[] with kyc
          const marketMakers = Array.isArray(response)
            ? response
            : (response as any)?.data || [];
          const transformedMarketMakers: ApiParticipant[] = marketMakers.map(
            (mm: any) => ({
              id: mm.id,
              name: mm.name,
              jurisdiction: mm.jurisdiction,
              status: mm.status as
                | "pending"
                | "approved"
                | "rejected"
                | "suspended"
                | "active",
              type: mm.type,
              updated_at:
                mm.updated_at ||
                mm.registrationDate ||
                new Date().toISOString(),
              created_at:
                mm.created_at ||
                mm.registrationDate ||
                new Date().toISOString(),
              kyc: {
                id: mm.id,
                legal_name: mm.name,
                license_id: null,
                regulatory_body: "",
                verification_status:
                  mm.licenseStatus === "approved" ? "approved" : "pending",
                document_url: "",
                verified_at:
                  mm.licenseStatus === "approved"
                    ? new Date().toISOString()
                    : null,
              },
              address: mm.address,
              contact_email: mm.contactEmail,
              contact_phone: mm.contactPhone,
              country: mm.jurisdiction,
            }),
          );
          setParticipants(transformedMarketMakers);
        } else {
          const data = await mockApi.getParticipants(participantType);
          // Cast or map to ApiParticipant[] for type safety
          setParticipants(data as unknown as ApiParticipant[]);
        }
      } catch (error) {
        console.error("Failed to fetch participants:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchParticipants();
  }, [participantType, type]);

  const filteredParticipants = participants.filter((p) => {
    const name = p.name || "";
    const country = p.country || p.jurisdiction || "";
    return (
      name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      country.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            Dashboard
          </Link>
          <span>/</span>
          <span className="text-foreground">Participants</span>
          {type && (
            <>
              <span>/</span>
              <span className="text-foreground">{pageTitle}</span>
            </>
          )}
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <Building2 className="text-primary" />
              {pageTitle}
            </h1>
            <p className="text-muted-foreground mt-1">
              View and manage registered {pageTitle.toLowerCase()}
            </p>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={18}
          />
          <input
            type="text"
            placeholder="Search by name or jurisdiction..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
          <Filter size={16} />
          Filters
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total", value: participants.length },
          {
            label: "Active",
            value: participants.filter((p) => p.status === "active").length,
          },
          {
            label: "Pending",
            value: participants.filter((p) => p.status === "pending").length,
          },
          {
            label: "Suspended",
            value: participants.filter((p) => p.status === "suspended").length,
          },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-semibold text-foreground mt-1">
                {stat.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Participants Table */}
      <Card>
        <CardHeader>
          <CardTitle>Entity Registry</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredParticipants.length === 0 ? (
            <div className="text-center py-12">
              <Building2
                className="mx-auto text-muted-foreground mb-4"
                size={48}
              />
              <p className="text-muted-foreground">No participants found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Name
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Type
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Jurisdiction
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      License
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Documents
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Last Activity
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredParticipants.map((participant) => {
                    const docs = participant.kyc?.document_url
                      ? JSON.parse(participant.kyc.document_url)
                      : [];
                    const jurisdiction =
                      participant.country || participant.jurisdiction || "";
                    const status = participant.status || "pending";
                    return (
                      <tr
                        key={participant.id}
                        onClick={() =>
                          navigate(
                            `/participants/${type}/${type === "brokers" ? participant.id : participant.kyc.id}`,
                          )
                        }
                        className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                      >
                        <td className="py-4 px-4">
                          {/* <Link
                            to={`/participants/${type}/${participant.id}`}
                            className="font-medium text-foreground hover:text-primary transition-colors"
                          > */}
                          {participant.name}
                          {/* </Link> */}
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">
                          {participant.type}
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">
                          {jurisdiction}
                        </td>
                        <td className="py-4 px-4">
                          <StatusBadge variant={getStatusVariant(status)} dot>
                            {status.charAt(0).toUpperCase() +
                              status.slice(1).toLowerCase()}
                          </StatusBadge>
                        </td>
                        <td className="py-4 px-4">
                          <StatusBadge
                            variant={getStatusVariant(
                              participant.kyc?.verification_status,
                            )}
                          >
                            {participant.kyc?.verification_status
                              .charAt(0)
                              .toUpperCase() +
                              participant.kyc?.verification_status
                                .slice(1)
                                .toLowerCase() || "pending"}
                          </StatusBadge>
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">
                          {docs.length} documents
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">
                          {new Date(
                            participant.updated_at,
                          ).toLocaleDateString()}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
