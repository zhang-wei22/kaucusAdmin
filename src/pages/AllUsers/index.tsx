import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Search,
  Filter,
  Building2,
  DollarSign,
  ChevronRight,
  Eye,
  AlertCircle,
  RotateCcw,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge, getStatusVariant } from "@/components/ui/status-badge";
import type { BrokerUser } from "@/lib/mock-data";
import { LIST_USERS } from "@/entities/user/api/userApi";
import {
  transformApiResponseArrayToBrokerUsers,
} from "@/entities/user/lib/transformers";
import {
  validateApiUserResponseArray,
} from "@/entities/user/lib/validators";

export default function AllUsersPage() {
  const [users, setUsers] = useState<BrokerUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState<BrokerUser | null>(null);

  const fetchUsers = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await LIST_USERS();

      console.log("📡 Raw API Response:", response);

      if (!validateApiUserResponseArray(response)) {
        const errorMsg = "Invalid API response format - validation failed";
        console.error(`❌ ${errorMsg}`);
        console.error("Response data:", response);
        throw new Error(errorMsg);
      }

      const transformedUsers = transformApiResponseArrayToBrokerUsers(response);
      setUsers(transformedUsers);

      console.log(
        `✅ Users fetched successfully: ${transformedUsers.length} users loaded`,
      );
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to fetch users";
      setError(errorMessage);

      console.error("❌ Failed to fetch users:", {
        status: (err as any)?.response?.status,
        message: errorMessage,
        data: (err as any)?.response?.data,
        fullError: err,
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(
    (user) =>
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.username?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.KaucusNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.accountNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.brokerName.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const totalBalance = users.reduce((acc, u) => acc + u.balance.available, 0);
  const activeUsers = users.filter((u) => u.status === "active");
  const pendingUsers = users.filter((u) => u.status === "pending");

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            Dashboard
          </Link>
          <ChevronRight size={14} />
          <span className="text-foreground">All Users</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <Users className="text-primary" />
              All Platform Users
            </h1>
            <p className="text-muted-foreground mt-1">
              View all users across brokers, issuing houses, dealers, and market
              makers
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="flex items-start gap-3 p-4 bg-destructive/10 border border-destructive/30 rounded-lg">
          <AlertCircle className="text-destructive flex-shrink-0 mt-0.5" size={20} />
          <div className="flex-1">
            <p className="text-sm font-medium text-destructive">{error}</p>
            <p className="text-xs text-destructive/80 mt-1">
              Please check your connection and try again.
            </p>
          </div>
          <button
            onClick={fetchUsers}
            className="flex items-center gap-2 px-3 py-1.5 bg-destructive text-destructive-foreground rounded text-sm font-medium hover:bg-destructive/90 transition-colors flex-shrink-0"
          >
            <RotateCcw size={14} />
            Retry
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Users size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {users.length}
                </p>
                <p className="text-sm text-muted-foreground">Total Users</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <Users size={20} className="text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {activeUsers.length}
                </p>
                <p className="text-sm text-muted-foreground">Active</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <Users size={20} className="text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {pendingUsers.length}
                </p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent">
                <DollarSign size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  ${(totalBalance / 1000).toFixed(1)}K
                </p>
                <p className="text-sm text-muted-foreground">Total Balance</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={18}
          />
          <input
            type="text"
            placeholder="Search by email, username, NA number, broker..."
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">
              Users ({filteredUsers.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {filteredUsers.length === 0 ? (
              <div className="text-center py-12">
                <Users
                  className="mx-auto text-muted-foreground mb-4"
                  size={48}
                />
                <p className="text-muted-foreground">No users found</p>
              </div>
            ) : (
              <div className={`overflow-x-auto ${isLoading ? "opacity-50 pointer-events-none" : ""}`}>
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        User
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        NA Number
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Broker
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Balance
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
                    {filteredUsers.map((user) => (
                      <tr
                        key={user.id}
                        className={`border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer ${selectedUser?.id === user.id ? "bg-accent" : ""
                          }`}
                        onClick={() => setSelectedUser(user)}
                      >
                        <td className="py-4 px-4">
                          <div>
                            <p className="font-medium text-foreground">
                              {user.username || "N/A"}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {user.email}
                            </p>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-sm font-mono">
                          {user.KaucusNumber}
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <Building2
                              size={14}
                              className="text-muted-foreground"
                            />
                            <span className="text-sm">{user.brokerName}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 font-medium">
                          ${user.balance.available.toLocaleString()}
                        </td>
                        <td className="py-4 px-4">
                          <StatusBadge
                            variant={getStatusVariant(user.status)}
                            dot
                          >
                            {user.status}
                          </StatusBadge>
                        </td>
                        <td className="py-4 px-4">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedUser(user);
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

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">User Details</CardTitle>
          </CardHeader>
          <CardContent>
            {!selectedUser ? (
              <div className="text-center py-12">
                <Users
                  className="mx-auto text-muted-foreground mb-4"
                  size={48}
                />
                <p className="text-muted-foreground">
                  Select a user to view details
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="font-medium text-foreground">
                    Basic Information
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">First Name</span>
                      <span className="font-medium">
                        {selectedUser.firstName || "N/A"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Last Name</span>
                      <span className="font-medium">
                        {selectedUser.lastName || "N/A"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Username</span>
                      <span className="font-medium">
                        {selectedUser.username || "N/A"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Email</span>
                      <span className="font-medium truncate ml-2">
                        {selectedUser.email}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Phone</span>
                      <span className="font-medium">
                        {selectedUser.phone || "N/A"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">KYC Level</span>
                      <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded">
                        Level {selectedUser.kycLevel}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-medium text-foreground">
                    Platform Details
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">NA Number</span>
                      <span className="font-mono text-xs">
                        {selectedUser.KaucusNumber}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Account Number
                      </span>
                      <span className="font-mono text-xs">
                        {selectedUser.accountNumber}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Broker</span>
                      <span className="font-medium">
                        {selectedUser.brokerName}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Broker ID</span>
                      <span className="font-mono text-xs">
                        {selectedUser.brokerId}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-medium text-foreground">
                    Account Balance
                  </h3>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-muted-foreground">
                        Available
                      </span>
                      <span className="text-xl font-bold text-foreground">
                        ${selectedUser.balance.available.toLocaleString()}
                      </span>
                    </div>
                    {selectedUser.balance.pending > 0 && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">
                          Pending
                        </span>
                        <span className="text-sm font-medium text-warning">
                          +${selectedUser.balance.pending.toLocaleString()}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between items-center mt-2 pt-2 border-t border-border">
                      <span className="text-sm text-muted-foreground">
                        Currency
                      </span>
                      <span className="text-sm font-medium">
                        {selectedUser.balance.currency}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-medium text-foreground">Activity</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Joined</span>
                      <span className="font-medium">
                        {new Date(selectedUser.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Last Login</span>
                      <span className="font-medium">
                        {new Date(selectedUser.lastLogin).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
