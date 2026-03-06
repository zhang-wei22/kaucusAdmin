import {
  InvestorMember,
  InvestorsResponse,
} from "../lib/secondaryMarket.types";

export const getDummyInvestors = (): InvestorsResponse => {
  const dummyInvestors: InvestorMember[] = [
    {
      id: 8887,
      uid: "ID7BC753F695",
      email: "goodluck5@cubeapp.org",
      username: {
        String: "goodluck_trader",
        Valid: true,
      },
      role: "member",
      group: "vip-1",
      level: 1,
      state: "active",
      broker: {
        String: "",
        Valid: false,
      },
      created_at: "2026-02-25T11:37:42.930607Z",
      updated_at: "2026-02-25T11:37:42.930607Z",
    },
    {
      id: 7499,
      uid: "ID7F9CB54F6B",
      email: "obiyom24@gmail.com",
      username: {
        String: "obiyombright",
        Valid: true,
      },
      role: "member",
      group: "vip-1",
      level: 1,
      state: "active",
      broker: {
        String: "cfbb3694-92a9-42ac-9876-011e06e51d0d",
        Valid: true,
      },
      created_at: "2026-02-21T14:06:50.309986Z",
      updated_at: "2026-02-21T14:06:50.309986Z",
    },
    {
      id: 6755,
      uid: "IDD67DA08B59",
      email: "testing-broker-3@cubeapp.org",
      username: {
        String: "realest",
        Valid: true,
      },
      role: "member",
      group: "vip-1",
      level: 1,
      state: "active",
      broker: {
        String: "1420e447-8bee-4271-aa52-a4043e9d1651",
        Valid: true,
      },
      created_at: "2026-02-17T17:27:15.237234Z",
      updated_at: "2026-02-17T17:27:15.237234Z",
    },
    {
      id: 6234,
      uid: "ID9A1B2C3D4E",
      email: "investor.plus@trading.com",
      username: {
        String: "investorplus",
        Valid: true,
      },
      role: "member",
      group: "vip-2",
      level: 2,
      state: "active",
      broker: {
        String: "a7f1c2b4-5d6e-4f8a-9b0c-1d2e3f4a5b6c",
        Valid: true,
      },
      created_at: "2026-02-15T09:22:15.123456Z",
      updated_at: "2026-02-15T09:22:15.123456Z",
    },
    {
      id: 5821,
      uid: "ID5E6F7G8H9I",
      email: "market.watcher@invest.org",
      username: {
        String: "marketwatch",
        Valid: true,
      },
      role: "member",
      group: "standard",
      level: 1,
      state: "active",
      broker: {
        String: "b8g2d3h5-6i7j-4k9l-0m1n-2o3p4q5r6s7t",
        Valid: true,
      },
      created_at: "2026-02-10T16:45:30.456789Z",
      updated_at: "2026-02-10T16:45:30.456789Z",
    },
  ];

  return {
    data: dummyInvestors,
    limit: 20,
    page: 1,
    total: dummyInvestors.length,
  };
};
