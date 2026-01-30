export interface Permission {
  id?: string;
  role: string;
  path: string;
  topic?: string;
  action: string;
  verb: string;
}
