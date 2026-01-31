import { useState } from "react";
import {
  Wifi,
  Key,
  Plus,
  Copy,
  Eye,
  EyeOff,
  Trash2,
  RefreshCw,
  Globe,
  Clock,
  CheckCircle,
  XCircle,
  Edit,
  ExternalLink,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ConfirmationModal } from "@/components/ui/confirmation-modal";

interface ApiKey {
  id: string;
  name: string;
  key: string;
  secret?: string;
  permissions: string[];
  createdAt: string;
  lastUsed: string;
  status: "active" | "revoked" | "expired";
  requestsToday: number;
  requestsLimit: number;
}

interface Webhook {
  id: string;
  name: string;
  url: string;
  events: string[];
  secret: string;
  status: "active" | "inactive" | "failing";
  lastTriggered: string;
  successRate: number;
  createdAt: string;
}

const apiKeys: ApiKey[] = [
  {
    id: "API001",
    name: "Production API Key",
    key: "pk_live_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    secret: "sk_live_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    permissions: ["read", "write", "trade"],
    createdAt: "2024-06-15",
    lastUsed: "2 mins ago",
    status: "active",
    requestsToday: 12450,
    requestsLimit: 100000,
  },
  {
    id: "API002",
    name: "Read-Only Key",
    key: "pk_live_yyyyyyyyyyyyyyyyyyyyyyyyyyyy",
    permissions: ["read"],
    createdAt: "2024-08-20",
    lastUsed: "1 hour ago",
    status: "active",
    requestsToday: 3200,
    requestsLimit: 50000,
  },
  {
    id: "API003",
    name: "Testing Key",
    key: "pk_test_zzzzzzzzzzzzzzzzzzzzzzzzzzzz",
    permissions: ["read", "write"],
    createdAt: "2024-12-01",
    lastUsed: "3 days ago",
    status: "active",
    requestsToday: 156,
    requestsLimit: 10000,
  },
  {
    id: "API004",
    name: "Legacy Integration",
    key: "pk_live_aaaaaaaaaaaaaaaaaaaaaaaaaaa",
    permissions: ["read"],
    createdAt: "2023-01-10",
    lastUsed: "30 days ago",
    status: "revoked",
    requestsToday: 0,
    requestsLimit: 50000,
  },
];

const webhooks: Webhook[] = [
  {
    id: "WH001",
    name: "Trade Notifications",
    url: "https://api.broker.com/webhooks/trades",
    events: ["trade.executed", "trade.cancelled", "trade.settled"],
    secret: "whsec_xxxxxxxxxxxxxxxx",
    status: "active",
    lastTriggered: "5 mins ago",
    successRate: 99.8,
    createdAt: "2024-03-15",
  },
  {
    id: "WH002",
    name: "Settlement Events",
    url: "https://api.broker.com/webhooks/settlements",
    events: ["settlement.pending", "settlement.completed", "settlement.failed"],
    secret: "whsec_yyyyyyyyyyyyyyyy",
    status: "active",
    lastTriggered: "15 mins ago",
    successRate: 100,
    createdAt: "2024-05-20",
  },
  {
    id: "WH003",
    name: "User Events",
    url: "https://api.broker.com/webhooks/users",
    events: ["user.created", "user.verified", "user.suspended"],
    secret: "whsec_zzzzzzzzzzzzzzzz",
    status: "failing",
    lastTriggered: "1 hour ago",
    successRate: 45.2,
    createdAt: "2024-07-10",
  },
];

const recentRequests = [
  {
    endpoint: "GET /v1/markets",
    status: 200,
    time: "45ms",
    timestamp: "2 secs ago",
  },
  {
    endpoint: "POST /v1/orders",
    status: 201,
    time: "120ms",
    timestamp: "5 secs ago",
  },
  {
    endpoint: "GET /v1/accounts",
    status: 200,
    time: "38ms",
    timestamp: "8 secs ago",
  },
  {
    endpoint: "DELETE /v1/orders/123",
    status: 200,
    time: "89ms",
    timestamp: "12 secs ago",
  },
  {
    endpoint: "GET /v1/trades",
    status: 500,
    time: "2100ms",
    timestamp: "15 secs ago",
  },
];

export default function ApisWebhooks() {
  const [activeTab, setActiveTab] = useState("api-keys");
  const [selectedApiKey, setSelectedApiKey] = useState<ApiKey | null>(null);
  const [selectedWebhook, setSelectedWebhook] = useState<Webhook | null>(null);
  const [showSecret, setShowSecret] = useState<Record<string, boolean>>({});
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<{
    type: "api" | "webhook";
    id: string;
  } | null>(null);

  const toggleSecretVisibility = (id: string) => {
    setShowSecret((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Key size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {apiKeys.length}
                </p>
                <p className="text-sm text-muted-foreground">API Keys</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent">
                <Globe size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {webhooks.length}
                </p>
                <p className="text-sm text-muted-foreground">Webhooks</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <Wifi size={20} className="text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">15,806</p>
                <p className="text-sm text-muted-foreground">Requests Today</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <Clock size={20} className="text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">45ms</p>
                <p className="text-sm text-muted-foreground">Avg Response</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs
        defaultValue="api-keys"
        value={activeTab}
        onValueChange={setActiveTab}
      >
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="api-keys">API Keys</TabsTrigger>
            <TabsTrigger value="webhooks">Webhooks</TabsTrigger>
            <TabsTrigger value="logs">Request Logs</TabsTrigger>
          </TabsList>

          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={16} />
            {activeTab === "webhooks" ? "Add Webhook" : "Create API Key"}
          </button>
        </div>

        <TabsContent value="api-keys" className="mt-4">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/30">
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Name
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Key
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Permissions
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Usage
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Status
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {apiKeys.map((apiKey) => (
                      <tr
                        key={apiKey.id}
                        className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                      >
                        <td
                          className="py-4 px-4 font-medium text-foreground cursor-pointer"
                          onClick={() => setSelectedApiKey(apiKey)}
                        >
                          {apiKey.name}
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <code className="text-sm bg-muted px-2 py-1 rounded">
                              {showSecret[apiKey.id]
                                ? apiKey.key
                                : apiKey.key.slice(0, 12) + "..."}
                            </code>
                            <button
                              onClick={() => toggleSecretVisibility(apiKey.id)}
                              className="p-1 hover:bg-muted rounded"
                            >
                              {showSecret[apiKey.id] ? (
                                <EyeOff size={14} />
                              ) : (
                                <Eye size={14} />
                              )}
                            </button>
                            <button
                              onClick={() => handleCopy(apiKey.key)}
                              className="p-1 hover:bg-muted rounded"
                            >
                              <Copy size={14} />
                            </button>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex gap-1">
                            {apiKey.permissions.map((perm) => (
                              <span
                                key={perm}
                                className="px-2 py-0.5 bg-accent text-xs rounded capitalize"
                              >
                                {perm}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">
                          {apiKey.requestsToday.toLocaleString()} /{" "}
                          {apiKey.requestsLimit.toLocaleString()}
                        </td>
                        <td className="py-4 px-4">
                          <StatusBadge
                            variant={
                              apiKey.status === "active"
                                ? "success"
                                : "destructive"
                            }
                            dot
                          >
                            {apiKey.status}
                          </StatusBadge>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setSelectedApiKey(apiKey)}
                              className="p-2 hover:bg-muted rounded-lg transition-colors"
                            >
                              <Edit
                                size={14}
                                className="text-muted-foreground"
                              />
                            </button>
                            <button
                              onClick={() => {
                                setItemToDelete({ type: "api", id: apiKey.id });
                                setShowDeleteModal(true);
                              }}
                              className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                            >
                              <Trash2 size={14} className="text-destructive" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="webhooks" className="mt-4">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/30">
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Name
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        URL
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Events
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Success Rate
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Status
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {webhooks.map((webhook) => (
                      <tr
                        key={webhook.id}
                        className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                      >
                        <td
                          className="py-4 px-4 font-medium text-foreground cursor-pointer"
                          onClick={() => setSelectedWebhook(webhook)}
                        >
                          {webhook.name}
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <code className="text-sm bg-muted px-2 py-1 rounded max-w-[200px] truncate">
                              {webhook.url}
                            </code>
                            <a
                              href={webhook.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1 hover:bg-muted rounded"
                            >
                              <ExternalLink size={14} />
                            </a>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">
                          {webhook.events.length} events
                        </td>
                        <td className="py-4 px-4">
                          <span
                            className={`font-medium ${
                              webhook.successRate >= 95
                                ? "text-success"
                                : webhook.successRate >= 80
                                  ? "text-warning"
                                  : "text-destructive"
                            }`}
                          >
                            {webhook.successRate}%
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <StatusBadge
                            variant={
                              webhook.status === "active"
                                ? "success"
                                : webhook.status === "failing"
                                  ? "destructive"
                                  : "warning"
                            }
                            dot
                          >
                            {webhook.status}
                          </StatusBadge>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                              <RefreshCw
                                size={14}
                                className="text-muted-foreground"
                              />
                            </button>
                            <button
                              onClick={() => setSelectedWebhook(webhook)}
                              className="p-2 hover:bg-muted rounded-lg transition-colors"
                            >
                              <Edit
                                size={14}
                                className="text-muted-foreground"
                              />
                            </button>
                            <button
                              onClick={() => {
                                setItemToDelete({
                                  type: "webhook",
                                  id: webhook.id,
                                });
                                setShowDeleteModal(true);
                              }}
                              className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                            >
                              <Trash2 size={14} className="text-destructive" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Recent API Requests</span>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-normal border border-input rounded-lg hover:bg-muted transition-colors">
                  <RefreshCw size={14} />
                  Refresh
                </button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {recentRequests.map((req, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      {req.status < 400 ? (
                        <CheckCircle size={16} className="text-success" />
                      ) : (
                        <XCircle size={16} className="text-destructive" />
                      )}
                      <code className="text-sm font-medium">
                        {req.endpoint}
                      </code>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span
                        className={`font-medium ${
                          req.status < 400 ? "text-success" : "text-destructive"
                        }`}
                      >
                        {req.status}
                      </span>
                      <span className="text-muted-foreground">{req.time}</span>
                      <span className="text-muted-foreground">
                        {req.timestamp}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* API Key Drawer */}
      <SideDrawer
        isOpen={!!selectedApiKey}
        onClose={() => setSelectedApiKey(null)}
        title={selectedApiKey?.name}
        subtitle="API Key Details"
        width="lg"
      >
        {selectedApiKey && (
          <div className="p-6 space-y-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground">
                  API Key
                </label>
                <div className="flex items-center gap-2 mt-1 p-3 bg-muted rounded-lg">
                  <code className="flex-1 text-sm">{selectedApiKey.key}</code>
                  <button onClick={() => handleCopy(selectedApiKey.key)}>
                    <Copy size={14} className="text-muted-foreground" />
                  </button>
                </div>
              </div>

              {selectedApiKey.secret && (
                <div>
                  <label className="text-sm font-medium text-foreground">
                    Secret Key
                  </label>
                  <div className="flex items-center gap-2 mt-1 p-3 bg-muted rounded-lg">
                    <code className="flex-1 text-sm">
                      {showSecret[selectedApiKey.id + "-detail"]
                        ? selectedApiKey.secret
                        : "••••••••••••••••••••••••••••••••"}
                    </code>
                    <button
                      onClick={() =>
                        toggleSecretVisibility(selectedApiKey.id + "-detail")
                      }
                    >
                      {showSecret[selectedApiKey.id + "-detail"] ? (
                        <EyeOff size={14} className="text-muted-foreground" />
                      ) : (
                        <Eye size={14} className="text-muted-foreground" />
                      )}
                    </button>
                    <button
                      onClick={() => handleCopy(selectedApiKey.secret || "")}
                    >
                      <Copy size={14} className="text-muted-foreground" />
                    </button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-xs text-muted-foreground">Created</p>
                  <p className="font-medium text-foreground">
                    {selectedApiKey.createdAt}
                  </p>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-xs text-muted-foreground">Last Used</p>
                  <p className="font-medium text-foreground">
                    {selectedApiKey.lastUsed}
                  </p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground">
                  Permissions
                </label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedApiKey.permissions.map((perm) => (
                    <span
                      key={perm}
                      className="px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-sm capitalize"
                    >
                      {perm}
                    </span>
                  ))}
                </div>
              </div>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Today's Usage
                      </p>
                      <p className="text-xl font-bold text-foreground">
                        {selectedApiKey.requestsToday.toLocaleString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Limit</p>
                      <p className="font-medium text-foreground">
                        {selectedApiKey.requestsLimit.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{
                        width: `${(selectedApiKey.requestsToday / selectedApiKey.requestsLimit) * 100}%`,
                      }}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 px-4 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                Regenerate Key
              </button>
              <button className="px-4 py-3 border border-destructive text-destructive rounded-lg font-medium hover:bg-destructive/10 transition-colors">
                Revoke
              </button>
            </div>
          </div>
        )}
      </SideDrawer>

      {/* Webhook Drawer */}
      <SideDrawer
        isOpen={!!selectedWebhook}
        onClose={() => setSelectedWebhook(null)}
        title={selectedWebhook?.name}
        subtitle="Webhook Configuration"
        width="lg"
      >
        {selectedWebhook && (
          <div className="p-6 space-y-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground">
                  Endpoint URL
                </label>
                <div className="flex items-center gap-2 mt-1 p-3 bg-muted rounded-lg">
                  <code className="flex-1 text-sm truncate">
                    {selectedWebhook.url}
                  </code>
                  <button onClick={() => handleCopy(selectedWebhook.url)}>
                    <Copy size={14} className="text-muted-foreground" />
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground">
                  Signing Secret
                </label>
                <div className="flex items-center gap-2 mt-1 p-3 bg-muted rounded-lg">
                  <code className="flex-1 text-sm">
                    {showSecret[selectedWebhook.id]
                      ? selectedWebhook.secret
                      : "••••••••••••••••"}
                  </code>
                  <button
                    onClick={() => toggleSecretVisibility(selectedWebhook.id)}
                  >
                    {showSecret[selectedWebhook.id] ? (
                      <EyeOff size={14} className="text-muted-foreground" />
                    ) : (
                      <Eye size={14} className="text-muted-foreground" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground">
                  Subscribed Events
                </label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedWebhook.events.map((event) => (
                    <span
                      key={event}
                      className="px-3 py-1.5 bg-accent text-accent-foreground rounded-lg text-sm"
                    >
                      {event}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-xs text-muted-foreground">Success Rate</p>
                  <p
                    className={`font-bold text-xl ${
                      selectedWebhook.successRate >= 95
                        ? "text-success"
                        : selectedWebhook.successRate >= 80
                          ? "text-warning"
                          : "text-destructive"
                    }`}
                  >
                    {selectedWebhook.successRate}%
                  </p>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-xs text-muted-foreground">
                    Last Triggered
                  </p>
                  <p className="font-medium text-foreground">
                    {selectedWebhook.lastTriggered}
                  
      <SideDrawer
        isOpen={!!selectedWebhook}
        onClose={() => setSelectedWebhook(null)}
        title={selectedWebhook?.name}
        subtitle="Webhook Configuration"
        width="lg"
      >
        {selectedWebhook && (
          <div className="p-6 space-y-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground">
                  Endpoint URL
                </label>
                <div className="flex items-center gap-2 mt-1 p-3 bg-muted rounded-lg">
                  <code className="flex-1 text-sm truncate">
                    {selectedWebhook.url}
                  </code>
                  <button onClick={() => handleCopy(selectedWebhook.url)}>
                    <Copy size={14} className="text-muted-foreground" />
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground">
                  Signing Secret
                </label>
                <div className="flex items-center gap-2 mt-1 p-3 bg-muted rounded-lg">
                  <code className="flex-1 text-sm">
                    {showSecret[selectedWebhook.id]
                      ? selectedWebhook.secret
                      : "••••••••••••••••"}
                  </code>
                  <button
                    onClick={() => toggleSecretVisibility(selectedWebhook.id)}
                  >
                    {showSecret[selectedWebhook.id] ? (
                      <EyeOff size={14} className="text-muted-foreground" />
                    ) : (
                      <Eye size={14} className="text-muted-foreground" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground">
                  Subscribed Events
                </label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedWebhook.events.map((event) => (
                    <span
                      key={event}
                      className="px-3 py-1.5 bg-accent text-accent-foreground rounded-lg text-sm"
                    >
                      {event}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-xs text-muted-foreground">Success Rate</p>
                  <p
                    className={`font-bold text-xl ${
                      selectedWebhook.successRate >= 95
                        ? "text-success"
                        : selectedWebhook.successRate >= 80
                          ? "text-warning"
                          : "text-destructive"
                    }`}
                  >
                    {selectedWebhook.successRate}%
                  </p>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-xs text-muted-foreground">
                    Last Triggered
                  </p>
                  <p className="font-medium text-foreground">
                    {selectedWebhook.lastTriggered}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 px-4 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                Send Test Event
              </button>
              <button className="px-4 py-3 border border-input rounded-lg font-medium hover:bg-muted transition-colors">
                Edit
              </button>
            </div>
          </div>
        )}
      </SideDrawer>

      {/* Delete Confirmation */}
      <ConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setItemToDelete(null);
        }}
        onConfirm={() => {
          setShowDeleteModal(false);
          setItemToDelete(null);
        }}
        title={`Delete ${itemToDelete?.type === "api" ? "API Key" : "Webhook"}`}
        message={`Are you sure you want to delete this ${
          itemToDelete?.type === "api" ? "API key" : "webhook"
        }? This action cannot be undone.`}
        confirmText="Delete"
        type="delete"
      />
    </div>
  );
}
