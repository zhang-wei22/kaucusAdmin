import { useEffect, useState, useRef } from "react";
import { INVESTOR_KYC } from "@/features/investorId/kyc/lib/KycApi";
import { KYCDetail } from "@/features/investorId/kyc/lib/kyc.types";

interface UseKycComplianceReturn {
  kycDetail: KYCDetail | null;
  loading: boolean;
  error: string | null;
  sectionRef: React.RefObject<HTMLDivElement>;
}

export const useKycCompliance = (memberId?: number): UseKycComplianceReturn => {
  const [kycDetail, setKycDetail] = useState<KYCDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const fetchedRef = useRef(false);

  // Lazy load API data when section becomes visible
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
            const data = await INVESTOR_KYC(memberId);

            if (mounted) {
              if (data && data.data) {
                setKycDetail(data.data);
              } else {
                setError("No KYC data found for this investor");
              }
            }
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
          } catch (err) {
            if (mounted) {
              setError("Failed to fetch KYC information");
            }
          } finally {
            if (mounted) {
              setLoading(false);
            }
          }
        }
      },
      { threshold: 0.9 },
    );

    observer.observe(sectionElement);

    return () => {
      mounted = false;
      observer.unobserve(sectionElement);
    };
  }, [memberId]);

  return { kycDetail, loading, error, sectionRef };
};
