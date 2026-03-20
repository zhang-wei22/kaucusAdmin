import { useEffect, useRef, useState } from "react";
import { getIssuerSummary, FinancialSummaryApiResponse } from "../FinancialInformationApi.ts";

interface UseFinancialInformationReturn {
  data: FinancialSummaryApiResponse | null;
  loading: boolean;
  error: string | null;
  sectionRef: React.RefObject<HTMLDivElement>;
}

export const useFinancialInformation = (
  memberId?: number,
): UseFinancialInformationReturn => {
  const [data, setData] = useState<FinancialSummaryApiResponse | null>(null);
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
            const response = await getIssuerSummary(memberId);
            if (mounted) {
              if (response) {
                setData(response);
              } else {
                setError("No financial metadata found for this investor.");
              }
            }
          } catch (err) {
            if (mounted) {
              setError("Failed to fetch financial summary.");
            }
          } finally {
            if (mounted) {
              setLoading(false);
            }
          }
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(sectionElement);

    return () => {
      mounted = false;
      observer.unobserve(sectionElement);
    };
  }, [memberId]);

  return { data, loading, error, sectionRef };
};
