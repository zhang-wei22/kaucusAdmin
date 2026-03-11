/**
 * MM Core Information Component
 * Displays company information, contact details, and basic data
 * Responsibility: Core information display and organization overview
 */

import { Mail, Phone, Users, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type {
  MMIdentification,
  Company,
  ContactInfo,
  QuotationMetrics,
} from "@/features/market-makers/types/market-maker-detail.types";

interface MMCoreInformationProps {
  identification: MMIdentification;
  company: Company;
  contact: ContactInfo;
  quotations: QuotationMetrics;
}

export const MMCoreInformation: React.FC<MMCoreInformationProps> = ({
  identification,
  company,
  contact,
  quotations,
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Core Information</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="company" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="company">Company</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
            <TabsTrigger value="operations">Operations</TabsTrigger>
          </TabsList>

          {/* Company Tab */}
          <TabsContent value="company" className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Founded</p>
                <p className="text-lg font-bold">{company.foundedYear}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Employees</p>
                <p className="text-lg font-bold">
                  {company.employees.toLocaleString()}
                </p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Entity Type</p>
                <p className="text-sm font-bold">{company.entityType}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Geographic Reach</p>
                <p className="text-sm font-bold capitalize">
                  {company.geographicReach.replace(/_/g, " ")}
                </p>
              </div>
              {company.parentCompany && (
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Parent Company</p>
                  <p className="text-sm font-bold">{company.parentCompany}</p>
                </div>
              )}
            </div>

            <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm font-medium text-blue-900 mb-2">
                Specializations
              </p>
              <div className="flex flex-wrap gap-2">
                {company.specializations.map((spec) => (
                  <span
                    key={spec}
                    className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Contact Tab */}
          <TabsContent value="contact" className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <Users size={16} className="text-gray-400 mt-1" />
                <div className="flex-1">
                  <p className="text-xs text-gray-500">Primary Contact</p>
                  <p className="text-sm font-medium">
                    {contact.primaryContact}
                  </p>
                  <p className="text-xs text-gray-600">{contact.title}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Mail size={16} className="text-gray-400" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500">Email</p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-sm font-medium text-blue-600 hover:underline truncate"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Phone size={16} className="text-gray-400" />
                <div className="flex-1">
                  <p className="text-xs text-gray-500">Phone</p>
                  <p className="text-sm font-medium">{contact.phone}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <BarChart3 size={16} className="text-gray-400" />
                <div className="flex-1">
                  <p className="text-xs text-gray-500">Trading Desk</p>
                  <a
                    href={`mailto:${contact.tradingDeskEmail}`}
                    className="text-sm font-medium text-blue-600 hover:underline"
                  >
                    {contact.tradingDeskEmail}
                  </a>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Operations Tab */}
          <TabsContent value="operations" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Active Quotes</p>
                <p className="text-2xl font-bold">
                  {quotations.activeQuotes.toLocaleString()}
                </p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Quote Refresh Rate</p>
                <p className="text-2xl font-bold">
                  {quotations.quoteRefreshRate}ms
                </p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Daily Volume</p>
                <p className="text-lg font-bold">
                  ${(quotations.totalDailyVolume / 1000000000).toFixed(2)}B
                </p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Active Hours</p>
                <p className="text-sm font-bold">{quotations.activeHours}</p>
              </div>
            </div>

            <div className="p-3 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm font-medium text-green-900">
                {identification.operatingMarkets.length} Operating Markets
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                {identification.operatingMarkets.map((market) => (
                  <span
                    key={market}
                    className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded"
                  >
                    {market}
                  </span>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
