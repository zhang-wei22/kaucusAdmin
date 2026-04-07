import ApiClient from "@/exchange/client";
import { ContactProfileResponse } from "./contacts.types";

export const CONTACT = async (memberId: number): Promise<ContactProfileResponse> => {
  try {
    const response = await new ApiClient("broker").get(
      `/admin/member-contacts/member/${memberId}`,
    );

    const data = response.data || response

    if (data) return data
  } catch (error) {
    console.error("Error fetching detail:", error);
    return null; 
  }
}