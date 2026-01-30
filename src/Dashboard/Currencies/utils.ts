// utils.ts

export type CurrencyType = {
  id: number;
  name: string;
  code: string;
  type: "coin" | "fiat" | "token";
  precision: string;
  position: string;
  iconUrl: string;
  price: number;
  status: boolean;
};

export const DUMMY_CURRENCIES: CurrencyType[] = [
  {
    id: 1,
    name: "Nonye Coin",
    code: "CMCM",
    type: "coin",
    precision: "8",
    position: "1",
    iconUrl:
      "https://addons.mozilla.org/user-media/previews/full/334/334658.png",
    price: 12345678,
    status: true,
  },
  {
    id: 2,
    name: "Goodness Token",
    code: "GOOD",
    type: "token",
    precision: "6",
    position: "2",
    iconUrl:
      "https://addons.mozilla.org/user-media/previews/full/334/334658.png",
    price: 875000,
    status: true,
  },
  {
    id: 3,
    name: "Naira",
    code: "NGN",
    type: "fiat",
    precision: "2",
    position: "3",
    iconUrl:
      "https://upload.wikimedia.org/wikipedia/commons/7/79/Flag_of_Nigeria.svg",
    price: 1,
    status: true,
  },
  {
    id: 4,
    name: "US Dollar",
    code: "USD",
    type: "fiat",
    precision: "2",
    position: "4",
    iconUrl:
      "https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg",
    price: 1650,
    status: true,
  },
  {
    id: 5,
    name: "Ethereum",
    code: "ETH",
    type: "coin",
    precision: "18",
    position: "5",
    iconUrl: "https://cryptologos.cc/logos/ethereum-eth-logo.png",
    price: 4500000,
    status: true,
  },
  {
    id: 6,
    name: "Bitcoin",
    code: "BTC",
    type: "coin",
    precision: "8",
    position: "6",
    iconUrl: "https://cryptologos.cc/logos/bitcoin-btc-logo.png",
    price: 72000000,
    status: true,
  },
  {
    id: 7,
    name: "Solana",
    code: "SOL",
    type: "coin",
    precision: "9",
    position: "7",
    iconUrl: "https://cryptologos.cc/logos/solana-sol-logo.png",
    price: 320000,
    status: false,
  },
  {
    id: 8,
    name: "USDT",
    code: "USDT",
    type: "token",
    precision: "6",
    position: "8",
    iconUrl: "https://cryptologos.cc/logos/tether-usdt-logo.png",
    price: 1650,
    status: true,
  },
  {
    id: 9,
    name: "Euro",
    code: "EUR",
    type: "fiat",
    precision: "2",
    position: "9",
    iconUrl:
      "https://upload.wikimedia.org/wikipedia/commons/b/b7/Flag_of_Europe.svg",
    price: 1780,
    status: true,
  },
  {
    id: 10,
    name: "Litecoin",
    code: "LTC",
    type: "coin",
    precision: "8",
    position: "10",
    iconUrl: "https://cryptologos.cc/logos/litecoin-ltc-logo.png",
    price: 980000,
    status: false,
  },
];
