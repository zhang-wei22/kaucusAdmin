import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Building2, Search, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  StatusBadge,
  getStatusVariant,
  getParticipantTypeLabel,
  getLicenseStatusLabel,
} from "@/components/ui/status-badge";
import { mockApi, type Participant } from "@/lib/mock-data";
import { LIST_BROKER_INSTITUTIONS } from "@/features/brokerDetail";
import type { BrokerInstitution } from "@/features/brokerDetail";
import { LIST_ISSUING_HOUSES } from "@/features/issuingHouseDetail";
import type { IssuingHouse } from "@/features/issuingHouseDetail";

const participantTypeMap: Record<string, string> = {
  brokers: "broker",
  "issuing-houses": "issuing_house",
  dealers: "dealer",
  "market-makers": "market_maker",
};

export default function ParticipantsPage() {
  const { type } = useParams<{ type: string }>();
  const [participants, setParticipants] = useState<
    Participant[] | BrokerInstitution[] | IssuingHouse[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const participantType = type ? participantTypeMap[type] : undefined;
  const pageTitle = type
    ? type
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
        } else {
          const data = await mockApi.getParticipants(participantType);
          setParticipants(data);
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
    const name = "name" in p ? p.name : "";
    const country =
      "country" in p ? p.country : "jurisdiction" in p ? p.jurisdiction : "";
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
                    const isBroker = "country" in participant;
                    const isIssuingHouse =
                      "jurisdiction" in participant &&
                      "license" in participant &&
                      "documents" in participant &&
                      !("country" in participant);
                    const name = "name" in participant ? participant.name : "";
                    const jurisdiction = isBroker
                      ? (participant as BrokerInstitution).country
                      : (participant as Participant | IssuingHouse)
                          .jurisdiction;
                    const status =
                      "status" in participant ? participant.status : "pending";

                    return (
                      <tr
                        key={participant.id}
                        className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <Link
                            to={`/participants/${type}/${participant.id}`}
                            className="font-medium text-foreground hover:text-primary transition-colors"
                          >
                            {name}
                          </Link>
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">
                          {isBroker
                            ? "Broker"
                            : isIssuingHouse
                              ? "Issuing House"
                              : getParticipantTypeLabel(
                                  (participant as Participant).type,
                                )}
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">
                          {jurisdiction}
                        </td>
                        <td className="py-4 px-4">
                          <StatusBadge variant={getStatusVariant(status)} dot>
                            {status}
                          </StatusBadge>
                        </td>
                        <td className="py-4 px-4">
                          {isBroker ? (
                            <StatusBadge
                              variant={getStatusVariant(
                                (participant as BrokerInstitution).kyc
                                  ?.verification_status,
                              )}
                            >
                              {(participant as BrokerInstitution).kyc
                                ?.verification_status || "pending"}
                            </StatusBadge>
                          ) : isIssuingHouse ? (
                            <StatusBadge
                              variant={getStatusVariant(
                                (participant as IssuingHouse).license,
                              )}
                            >
                              {(participant as IssuingHouse).license}
                            </StatusBadge>
                          ) : (
                            <StatusBadge
                              variant={getStatusVariant(
                                (participant as Participant).licenseStatus,
                              )}
                            >
                              {getLicenseStatusLabel(
                                (participant as Participant).licenseStatus,
                              )}
                            </StatusBadge>
                          )}
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">
                          {isBroker
                            ? "—"
                            : isIssuingHouse
                              ? (participant as IssuingHouse).documents
                              : `${(participant as Participant).documentsVerified}/${(participant as Participant).documentsSubmitted} verified`}
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">
                          {isBroker
                            ? new Date(
                                (participant as BrokerInstitution).UpdatedAt,
                              ).toLocaleDateString()
                            : isIssuingHouse
                              ? (participant as IssuingHouse).last_activity
                              : new Date(
                                  (participant as Participant).lastActivity,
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
