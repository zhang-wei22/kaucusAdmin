import { useEffect, useRef, useState } from "react";
import { InvestmentProfileResponse } from "@/features/investorId/investmentProfile/lib/investmentProfile.types";
import { INVESTOR_PROFILE } from "@/features/investorId/investmentProfile/lib/InvestmentProfileApi";

export interface UseInvestmentProfileReturn {
  data: InvestmentProfileResponse | null;
  loading: boolean;
  error: string | null;
  sectionRef: React.RefObject<HTMLDivElement>;
}

/**
 * Custom hook to handle investment profile data fetching with lazy loading
 * Uses Intersection Observer to fetch data only when section is visible
 *
 * @param memberId - The member ID to fetch data for
 * @returns Object containing data, loading state, error, and ref for intersection observer
 */
export const useInvestmentProfile = (
  memberId?: number,
): UseInvestmentProfileReturn => {
  const [data, setData] = useState<InvestmentProfileResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (!memberId || fetchedRef.current) return;

    const sectionElement = sectionRef.current;
    if (!sectionElement) return;

    let mounted = true;

    const observer = new IntersectionObserver(
      async (entries) => {
        if (entries[0].isIntersecting && !fetchedRef.current && mounted) {
          fetchedRef.current = true;
          setLoading(true);
          setError(null);

          try {
            const fetchedData = await INVESTOR_PROFILE(memberId);

            if (mounted) {
              if (fetchedData) {
                setData(fetchedData);
              } else {
                setError("No Investor Profile found");
              }
            }
          } catch {
            if (mounted) {
              setError("Failed to fetch Investor profile");
            }
          } finally {
            if (mounted) {
              setLoading(false);
            }
          }
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(sectionElement);

    return () => {
      mounted = false;
      observer.unobserve(sectionElement);
    };
  }, [memberId]);

  return {
    data,
    loading,
    error,
    sectionRef,
  };
};
