export interface Currency {
  id: number;
  code: string;
  name: string;
  symbol: string;
  status: "enabled" | "disabled";
  type?: string;
  precision?: string;
  position?: string;
  icon_url?: string;
  price?: string;
  created_at: string;
  updated_at: string;
}

// data.append("code", "");
// data.append("name", "");
// data.append("precision", "8");
// data.append("price", "");
// data.append("status", "");
// data.append("icon_url", "");
// data.append("description", "");
// data.append("homepage", "");
// data.append("type", "coin");
// data.append("position", "");
// data.append("base_factor", "");
// data.append("subunits", "");

export interface CreateCurrencyPayload {
  code: string;
  name: string;
  symbol?: string;
  status?: "enabled" | "disabled";
  precision?: string;
  price?: string;
  icon_url?: string;
  description?: string;
  homepage?: string;
  type: string;
  position: string;
  base_factor?: string;
  subunits?: string;
}

export interface UpdateCurrencyPayload {
  name?: string;
  status?: "enabled" | "disabled";
  type?: string;
  precision?: string;
  position?: string;
  icon_url?: string;
  price?: string;
  description?: string;
  homepage?: string;
}
