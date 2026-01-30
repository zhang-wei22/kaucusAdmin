export interface CompanyService {
  /** Company service record */
  id: string;

  /** Company info */
  company_id: string;
  company_name: string;
  company_website?: string;

  /** Service info */
  service_id: string;
  service_name: string;
  service_description?: string;

  /** Plan info */
  plan_id: string;
  plan_name?: string;

  /** Lifecycle status */
  status: "inactive" | "active" | "suspended" | "expired";

  /** Dates */
  started_at: string;
  expires_at: string;
}

export interface SuspendCompanyServicePayload {
  company_id: string;
  service_id: string;
  reason: string;
}
