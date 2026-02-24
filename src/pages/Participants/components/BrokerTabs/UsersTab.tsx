import { Users, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge, getStatusVariant } from "@/components/ui/status-badge";
import type { BrokerUser } from "@/lib/mock-data";

interface UsersTabProps {
  users: BrokerUser[];
  onSelectUser: (user: BrokerUser) => void;
}

export function UsersTab({ users, onSelectUser }: UsersTabProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Broker Users ({users.length})</CardTitle>
      </CardHeader>
      <CardContent>
        {users.length === 0 ? (
          <div className="text-center py-12">
            <Users className="mx-auto text-muted-foreground mb-4" size={48} />
            <p className="text-muted-foreground">No users registered yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    User
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Kaucus Number
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Account
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    KYC Level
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
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => onSelectUser(user)}
                  >
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium text-foreground">
                          {user.username || user.email}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm font-mono">
                      {user.KaucusNumber}
                    </td>
                    <td className="py-4 px-4 text-sm font-mono">
                      {user.accountNumber}
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded">
                        Level {user.kycLevel}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge variant={getStatusVariant(user.status)} dot>
                        {user.status}
                      </StatusBadge>
                    </td>
                    <td className="py-4 px-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectUser(user);
                        }}
                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                      >
                        <Eye size={16} className="text-muted-foreground" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
