/**
 * Broker Users API Client
 * Endpoint: https://www.cubegroup.io/api/v2/auth/resource/users/broker
 */

import ApiClient from "@/exchange/client";
import type {
  BrokerUser,
  TransformedBrokerUser,
  BrokerUserData,
} from "./brokerUsers.types";

/**
 * Parse JSON string from data field
 */
const parseUserData = (dataString: string): BrokerUserData => {
  try {
    return JSON.parse(dataString);
  } catch {
    return {
      first_name: "",
      last_name: "",
    };
  }
};

/**
 * Transform API response to UI format
 */
const transformBrokerUser = (
  user: BrokerUser,
  brokerId: string,
  brokerName: string,
): TransformedBrokerUser => {
  const userData = parseUserData(user.data);

  return {
    id: user.uid,
    uid: user.uid,
    email: user.email,
    firstName: userData.first_name || null,
    lastName: userData.last_name || null,
    username: user.username || null,
    phone: user.phone || null,
    status: user.state as "active" | "pending" | "suspended" | "inactive",
    role: user.role,
    level: user.level,
    kycLevel: user.level,
    KaucusNumber: "N/A",
    accountNumber: "N/A",
    balance: {
      available: 0,
      pending: 0,
      currency: "USD",
    },
    createdAt: user.created_at,
    updatedAt: user.updated_at,
    lastLogin: user.updated_at, // Use updated_at as lastLogin
    brokerId,
    brokerName,
  };
};

/**
 * List users for a broker institution
 * GET /api/v2/auth/resource/users/broker
 * Headers: Authorization (Bearer token), Broker (broker UUID)
 */
export const LIST_BROKER_USERS = async (
  brokerId: string,
  brokerName: string,
): Promise<TransformedBrokerUser[] | null> => {
  try {
    const url = `/resource/users/broker`;

    const client = new ApiClient("auth");
    const { data: res } = await client.get(
      url,
      {},
      {
        headers: {
          Broker: brokerId,
        },
      },
    );

    console.log("🔍 LIST_BROKER_USERS - API Response:", res);

    if (!res) {
      console.log("🟡 No broker users data received");
      return null;
    }

    // Ensure response is an array
    const users: BrokerUser[] = Array.isArray(res) ? res : (res?.data ?? []);

    // Transform the response to UI format
    const transformedUsers = users.map((user) =>
      transformBrokerUser(user, brokerId, brokerName),
    );

    console.log("✅ Broker users fetched successfully", {
      count: transformedUsers.length,
      users: transformedUsers,
    });

    return transformedUsers;
  } catch (error) {
    console.error("❌ Error fetching broker users:", error);
    return null;
  }
};

/**
 * Get a single user details
 * GET /api/v2/auth/resource/users/broker/{uid}
 * Headers: Authorization (Bearer token), Broker (broker UUID)
 */
export const GET_BROKER_USER = async (
  uid: string,
  brokerId: string,
  brokerName: string,
): Promise<TransformedBrokerUser | null> => {
  try {
    const url = `/resource/users/broker/${uid}`;

    console.log("🔍 GET_BROKER_USER - Requesting URL:", url);
    console.log("🔍 GET_BROKER_USER - Broker ID:", brokerId);

    const client = new ApiClient("auth");
    const { data: res } = await client.get(
      url,
      {},
      {
        headers: {
          Broker: brokerId,
        },
      },
    );

    console.log("🔍 GET_BROKER_USER - API Response:", res);

    if (!res) return null;

    const user: BrokerUser = res;
    return transformBrokerUser(user, brokerId, brokerName);
  } catch (error) {
    console.error("❌ Error fetching broker user:", error);
    return null;
  }
};
