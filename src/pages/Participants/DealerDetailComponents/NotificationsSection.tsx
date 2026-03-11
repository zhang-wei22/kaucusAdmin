/**
 * Notifications & Alerts Section (Phase 3)
 * Displays system notifications, alerts, and important messages
 * Responsibility: Alert and notification management
 */

import {
  Bell,
  AlertCircle,
  CheckCircle,
  Info,
  Zap,
  Eye,
  EyeOff,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/ui/status-badge";
import { useState } from "react";
import type { Notification } from "@/features/dealers/types/dealer-detail.types";

interface NotificationsSectionProps {
  notifications?: Notification[];
}

export const NotificationsSection: React.FC<NotificationsSectionProps> = ({
  notifications = [],
}) => {
  const [markAsRead, setMarkAsRead] = useState<Set<string>>(new Set());

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "alert":
        return <AlertCircle className="w-4 h-4" />;
      case "warning":
        return <Zap className="w-4 h-4" />;
      case "success":
        return <CheckCircle className="w-4 h-4" />;
      case "info":
        return <Info className="w-4 h-4" />;
      default:
        return <Bell className="w-4 h-4" />;
    }
  };

  const getNotificationColor = (
    type: string,
  ): "success" | "warning" | "destructive" | "info" | "muted" => {
    switch (type) {
      case "alert":
        return "destructive";
      case "warning":
        return "warning";
      case "success":
        return "success";
      case "info":
        return "info";
      default:
        return "muted";
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;
  const alertCount = notifications.filter(
    (n) => n.type === "alert" || n.priority === "critical",
  ).length;

  const toggleReadStatus = (id: string) => {
    const newSet = new Set(markAsRead);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setMarkAsRead(newSet);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Notifications & Alerts
          </div>
          <div className="flex items-center gap-2">
            {alertCount > 0 && (
              <span className="inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-red-600 rounded-full">
                {alertCount}
              </span>
            )}
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {notifications.length === 0 ? (
          <div className="p-8 text-center bg-gray-50 rounded-lg border border-gray-200">
            <Bell className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">No notifications</p>
          </div>
        ) : (
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="alert">
                Alerts {alertCount > 0 && `(${alertCount})`}
              </TabsTrigger>
              <TabsTrigger value="warning">Warnings</TabsTrigger>
              <TabsTrigger value="info">Info</TabsTrigger>
              <TabsTrigger value="success">Success</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-3 mt-4">
              <div className="space-y-3 max-h-[500px] overflow-y-auto">
                {notifications.map((notif) => (
                  <div
                    key={notif.notificationId}
                    className={`flex gap-3 p-4 rounded-lg border transition-all ${
                      markAsRead.has(notif.notificationId) || notif.read
                        ? "bg-gray-50 border-gray-200 opacity-60"
                        : "bg-blue-50 border-blue-200"
                    }`}
                  >
                    <div className="flex-shrink-0 mt-0.5 text-gray-600">
                      {getNotificationIcon(notif.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p
                            className={`font-medium text-sm ${
                              markAsRead.has(notif.notificationId) || notif.read
                                ? "text-gray-700"
                                : "text-gray-900"
                            }`}
                          >
                            {notif.title}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(notif.timestamp).toLocaleString()}
                          </p>
                        </div>
                        <StatusBadge variant={getNotificationColor(notif.type)}>
                          {notif.priority.charAt(0).toUpperCase() +
                            notif.priority.slice(1)}
                        </StatusBadge>
                      </div>
                      <p className="text-sm text-gray-600 mt-2">
                        {notif.message}
                      </p>
                      {notif.actionUrl && (
                        <a
                          href={notif.actionUrl}
                          className="text-xs text-blue-600 hover:text-blue-700 mt-2 inline-block"
                        >
                          Take Action →
                        </a>
                      )}
                    </div>
                    <button
                      onClick={() => toggleReadStatus(notif.notificationId)}
                      className="flex-shrink-0 text-gray-400 hover:text-gray-600"
                    >
                      {markAsRead.has(notif.notificationId) || notif.read ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </TabsContent>

            {["alert", "warning", "info", "success"].map((type) => (
              <TabsContent key={type} value={type} className="space-y-3 mt-4">
                <div className="space-y-3 max-h-[500px] overflow-y-auto">
                  {notifications
                    .filter((n) => n.type === type)
                    .map((notif) => (
                      <div
                        key={notif.notificationId}
                        className={`flex gap-3 p-4 rounded-lg border transition-all ${
                          markAsRead.has(notif.notificationId) || notif.read
                            ? "bg-gray-50 border-gray-200 opacity-60"
                            : "bg-blue-50 border-blue-200"
                        }`}
                      >
                        <div className="flex-shrink-0 mt-0.5 text-gray-600">
                          {getNotificationIcon(notif.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p
                                className={`font-medium text-sm ${
                                  markAsRead.has(notif.notificationId) ||
                                  notif.read
                                    ? "text-gray-700"
                                    : "text-gray-900"
                                }`}
                              >
                                {notif.title}
                              </p>
                              <p className="text-xs text-gray-500 mt-1">
                                {new Date(notif.timestamp).toLocaleString()}
                              </p>
                            </div>
                            <StatusBadge
                              variant={getNotificationColor(notif.type)}
                            >
                              {notif.priority.charAt(0).toUpperCase() +
                                notif.priority.slice(1)}
                            </StatusBadge>
                          </div>
                          <p className="text-sm text-gray-600 mt-2">
                            {notif.message}
                          </p>
                        </div>
                      </div>
                    ))}

                  {notifications.filter((n) => n.type === type).length ===
                    0 && (
                    <div className="p-8 text-center bg-gray-50 rounded-lg border border-gray-200">
                      <Info className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-600">No {type} notifications</p>
                    </div>
                  )}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        )}

        {notifications.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">
                {notifications.length}
              </p>
              <p className="text-xs text-gray-600 mt-1">Total</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-red-600">{alertCount}</p>
              <p className="text-xs text-gray-600 mt-1">Critical</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-600">
                {notifications.filter((n) => n.type === "warning").length}
              </p>
              <p className="text-xs text-gray-600 mt-1">Warnings</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{unreadCount}</p>
              <p className="text-xs text-gray-600 mt-1">Unread</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
