export interface ChartData {
  month: string;
  revenue: number;
}

export interface Data {
  id: string;
  entity: string;
  entity_id: string;
  entity_type: string;
  fee_type: string;
  amount: string;
  currency: string;
  paid_amount: string;
  period: string;
  description: string;
  notes: string;
  status: "generated" | "pending" | "overdue" | "paid" | "settled" | "archived";
  due_date: string;
  invoice_reference: string;
  external_reference: string;
  created_by: number;
  paid_at: string | null;
  settled_at: string | null;
  archived_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Metrics {
  collected: number;
  collected_change: number;
  collected_mtd: number;
  overdue: number;
  overdue_change: number;
  overdue_mtd: number;
  pending: number;
  pending_change: number;
  pending_mtd: number;
  total_rev_change: number;
  total_rev_mtd: number;
  total_revenue: number;
}

export interface PlatformStatsResponse {
  chart_data: ChartData[];
  metrics: Metrics;
}

export interface PlatformFeesResponse {
  fees: Data[];
  page?: number;
  per_page?: number;
  total?: number;
  total_pages?: number;
}

export interface PlatformFeesQueryParams {
  page?: number;
  limit?: number;
  status?: string;
  entity_type?: string;
  fee_type?: string;
  currency?: string;
  from_date?: string;
  to_date?: string;
  entity_id?: string;
}

export interface FilterOptions {
  entity_types: string[];
  fee_types: string[];
  statuses: string[];
  currencies: string[];
  entity_ids: string[];
}
