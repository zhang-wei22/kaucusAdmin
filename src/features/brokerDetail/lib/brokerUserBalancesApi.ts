/**
 * Broker User Balances API Client
 * Endpoint: https://www.cubegroup.io/api/v2/finex/admin/broker/user/balances/{uid}
 */

import ApiClient from "@/exchange/client";
import type {
  Balance,
  TransformedBalance,
  UserBalancesData,
} from "./brokerUserBalances.types";

/**
 * Transform API balance to UI format
 */
const transformBalance = (balance: Balance): TransformedBalance => {
  const availableAmount = parseFloat(balance.balance) || 0;
  const lockedAmount = parseFloat(balance.locked) || 0;
  const totalBalance = availableAmount + lockedAmount;

  return {
    available: availableAmount,
    locked: lockedAmount,
    balance: totalBalance,
    value: totalBalance, // in naira
    currency: balance.currency_id.toUpperCase(),
    type: balance.type,
  };
};

/**
 * Get user balances for a broker
 * GET /api/v2/finex/admin/broker/user/balances/{uid}
 * Headers: Authorization (Bearer token), Broker (broker UUID)
 */
export const GET_USER_BALANCES = async (
  uid: string,
  brokerId: string,
): Promise<UserBalancesData | null> => {
  try {
    const url = `/admin/broker/user/balances/${uid}`;

    console.log("🔍 GET_USER_BALANCES - Requesting URL:", url);
    console.log("🔍 GET_USER_BALANCES - Broker ID:", brokerId);

    const client = new ApiClient("finex");
    const { data: res } = await client.get(
      url,
      {},
      {
        headers: {
          Broker: brokerId,
        },
      },
    );

    console.log("🔍 GET_USER_BALANCES - API Response:", res);

    if (!res || !res.balances) {
      console.log("🟡 No balances data received for user:", uid);
      return {
        balances: [],
        total: 0,
        hasBalances: false,
      };
    }

    // Transform the balances
    const transformedBalances = res.balances.map((balance) =>
      transformBalance(balance),
    );

    // Calculate total sum of all balance values
    const total = transformedBalances.reduce(
      (sum, balance) => sum + balance.value,
      0,
    );

    const balancesData: UserBalancesData = {
      balances: transformedBalances,
      total,
      hasBalances: transformedBalances.length > 0,
    };

    console.log("✅ User balances fetched successfully", balancesData);

    return balancesData;
  } catch (error) {
    // Check if it's a 400 error (user not found)
    if (
      error instanceof Error &&
      "response" in error &&
      (error as Record<string, unknown>).response &&
      typeof (error as Record<string, unknown>).response === "object" &&
      "status" in ((error as Record<string, unknown>).response as object) &&
      (((error as Record<string, unknown>).response as Record<string, unknown>)
        .status as number) === 400
    ) {
      console.log("🟡 User has no balances (400 error):", uid);
      return {
        balances: [],
        total: 0,
        hasBalances: false,
      };
    }

    console.error("❌ Error fetching user balances:", error);
    return null;
  }
};
