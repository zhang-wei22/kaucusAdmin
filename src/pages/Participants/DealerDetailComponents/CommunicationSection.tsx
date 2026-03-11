/**
 * Communication & Relationship Management Section
 * Displays account manager info, support tickets, and communication history
 * Responsibility: Communication and relationship tracking
 */

import { Mail, MessageSquare, AlertCircle, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/ui/status-badge";
import type { Communication } from "@/features/dealers/types/dealer-detail.types";

interface CommunicationSectionProps {
  communication: Communication;
}

export const CommunicationSection: React.FC<CommunicationSectionProps> = ({
  communication,
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5" />
          Communication & Relationship Management
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="tickets">Support Tickets</TabsTrigger>
            <TabsTrigger value="contact">Contact Info</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-xs text-gray-600 mb-1">Total Messages</p>
                <p className="text-2xl font-bold text-gray-900">
                  {communication.messagesCount}
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-xs text-gray-600 mb-1">Open Tickets</p>
                <p className="text-2xl font-bold text-orange-600">
                  {communication.openSupportTickets}
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-xs text-gray-600 mb-1">Escalations</p>
                <p className="text-2xl font-bold text-red-600">
                  {communication.escalationsCount}
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-xs text-gray-600 mb-1">Last Contact</p>
                <p className="text-sm font-semibold text-gray-900">
                  {communication.lastCommunicationDate
                    ? new Date(
                        communication.lastCommunicationDate,
                      ).toLocaleDateString()
                    : "N/A"}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-gray-700">Account Manager</h4>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">
                      {communication.accountManager}
                    </p>
                    {communication.accountManagerEmail && (
                      <p className="text-sm text-gray-600 mt-2 flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        {communication.accountManagerEmail}
                      </p>
                    )}
                  </div>
                  <StatusBadge variant="success">Active</StatusBadge>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-gray-700">
                Preferred Contact Method
              </h4>
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div
                  className={`w-3 h-3 rounded-full ${
                    communication.preferredContactMethod === "email"
                      ? "bg-blue-600"
                      : communication.preferredContactMethod === "phone"
                        ? "bg-green-600"
                        : "bg-purple-600"
                  }`}
                />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    {communication.preferredContactMethod
                      .charAt(0)
                      .toUpperCase() +
                      communication.preferredContactMethod.slice(1)}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {communication.preferredContactMethod === "email"
                      ? "Email is the preferred contact method"
                      : communication.preferredContactMethod === "phone"
                        ? "Phone is the preferred contact method"
                        : "Client Portal is the preferred contact method"}
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Support Tickets Tab */}
          <TabsContent value="tickets" className="space-y-4">
            <div className="space-y-3">
              {Array.from({ length: communication.openSupportTickets }).map(
                (_, i) => (
                  <div
                    key={i}
                    className="flex items-start justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <p className="font-semibold text-gray-900">
                          Ticket #{1001 + i}
                        </p>
                        <StatusBadge variant="warning">Open</StatusBadge>
                      </div>
                      <p className="text-sm text-gray-600">
                        {i === 0
                          ? "Account reconciliation issue"
                          : i === 1
                            ? "Settlement delay investigation"
                            : "Payment method verification"}
                      </p>
                      <p className="text-xs text-gray-500 mt-2">
                        Created{" "}
                        {i === 0
                          ? "Today"
                          : i === 1
                            ? "Yesterday"
                            : `${i} days ago`}
                      </p>
                    </div>
                    <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0" />
                  </div>
                ),
              )}

              {communication.openSupportTickets === 0 && (
                <div className="p-8 text-center bg-gray-50 rounded-lg border border-gray-200">
                  <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
                  <p className="text-gray-600">No open support tickets</p>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Contact Info Tab */}
          <TabsContent value="contact" className="space-y-4">
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <h4 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Primary Email
                </h4>
                <p className="text-sm text-gray-600 break-all">
                  {communication.accountManagerEmail || "Not provided"}
                </p>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <h4 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Communication Channels
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        communication.preferredContactMethod === "email"
                          ? "bg-blue-600"
                          : "bg-gray-400"
                      }`}
                    />
                    <span className="text-sm text-gray-600">Email</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        communication.preferredContactMethod === "phone"
                          ? "bg-green-600"
                          : "bg-gray-400"
                      }`}
                    />
                    <span className="text-sm text-gray-600">Phone</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        communication.preferredContactMethod === "portal"
                          ? "bg-purple-600"
                          : "bg-gray-400"
                      }`}
                    />
                    <span className="text-sm text-gray-600">Client Portal</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                  Health Status
                </h4>
                <p className="text-sm text-gray-600">
                  {communication.escalationsCount > 3
                    ? "Requires attention - Multiple escalations"
                    : communication.openSupportTickets > 2
                      ? "Fair - Several open tickets"
                      : "Good - Relationship is healthy"}
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
