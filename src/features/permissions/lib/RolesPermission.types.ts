export interface Permission {
  id: number
  action: "ACCEPT" | "AUDIT" | "DROP"
  role: string
  verb: string
  path: string
  topic: string | null
  created_at: string
  updated_at: string
}

export interface PermissionParams {
  page: number
  limit: number
}