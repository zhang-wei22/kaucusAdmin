import { RecentActivity } from "../lib/secondaryMarket.types";

export const getDummyRecentActivity = (symbol: string): RecentActivity[] => {
  const activities: RecentActivity[] = [
    {
      id: "1",
      icon: "user",
      title: "New user registration",
      description: `Sarah Mitchell registered for ${symbol} trading`,
      time: "1:04:14 PM",
    },
    {
      id: "2",
      icon: "trade",
      title: "Large trade executed",
      description: `₦45,000 AAPL trade completed`,
      time: "1:01:14 PM",
    },
    {
      id: "3",
      icon: "deposit",
      title: "Deposit received",
      description: `₦10,000 from John Trader`,
      time: "12:54:14 PM",
    },
    {
      id: "4",
      icon: "alert",
      title: "High volume alert",
      description: "Trading spike detected on this security",
      time: "12:38:14 PM",
    },
    {
      id: "5",
      icon: "verify",
      title: "User verification completed",
      description: "Mike Johnson account verified",
      time: "12:06:14 PM",
    },
  ];

  return activities;
};
