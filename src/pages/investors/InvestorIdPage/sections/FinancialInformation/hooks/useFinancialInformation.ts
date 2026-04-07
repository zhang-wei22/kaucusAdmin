import { useEffect, useRef, useState } from "react";
import {
  getIssuerSummary,
  getIssuerSummaryMonthlyTrends,
  FinancialSummaryApiResponse,
  IssuerMonthlyTrendApiResponse,
} from "../FinancialInformationApi.ts";

interface MonthlyTrend {
  month: string;
  amount: number;
}

interface UseFinancialInformationReturn {
  data: FinancialSummaryApiResponse | null;
  monthlyInvestmentTrend: MonthlyTrend[];
  loading: boolean;
  error: string | null;
  sectionRef: React.RefObject<HTMLDivElement>;
}

const monthNameMap: Record<string, string> = {
  jan: "January",
  feb: "February",
  mar: "March",
  apr: "April",
  may: "May",
  jun: "June",
  jul: "July",
  aug: "August",
  sep: "September",
  oct: "October",
  nov: "November",
  dec: "December",
};

const normalizeMonthlyTrend = (payload: IssuerMonthlyTrendApiResponse): MonthlyTrend[] => {
  const entries = Object.entries(payload.monthly_trade_totals || {});
  const normalized = entries.map(([key, value]) => {
    const [rawMonth, rawYear] = key.split("_");
    const monthName = monthNameMap[rawMonth.toLowerCase()] || rawMonth;

    return {
      month: `${monthName} ${rawYear}`,
      amount: Number(value) || 0,
    };
  });

  // sort by year then month index to keep chronological order
  return normalized.sort((a, b) => {
    const [aMonth, aYear] = a.month.split(" ");
    const [bMonth, bYear] = b.month.split(" ");
    const aIndex = Object.values(monthNameMap).indexOf(aMonth);
    const bIndex = Object.values(monthNameMap).indexOf(bMonth);

    if (aYear !== bYear) return Number(aYear) - Number(bYear);
    return aIndex - bIndex;
  });
};

export const useFinancialInformation = (
  memberId?: number,
  marketType?: string,
): UseFinancialInformationReturn => {
  const [data, setData] = useState<FinancialSummaryApiResponse | null>(null);
  const [monthlyInvestmentTrend, setMonthlyInvestmentTrend] = useState<MonthlyTrend[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (!memberId || !marketType || fetchedRef.current) return;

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
            const [summaryResponse, trendResponse] = await Promise.all([
              getIssuerSummary(memberId),
              getIssuerSummaryMonthlyTrends(memberId, marketType),
            ]);

            if (mounted) {
              if (summaryResponse) {
                setData(summaryResponse);
              } else {
                setError("No financial metadata found for this investor.");
              }

              if (trendResponse && trendResponse.monthly_trade_totals) {
                setMonthlyInvestmentTrend(normalizeMonthlyTrend(trendResponse));
              }
            }
          } catch (err) {
            if (mounted) {
              setError("Failed to fetch financial summary or monthly trend data.");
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
  }, [memberId, marketType]);

  return { data, monthlyInvestmentTrend, loading, error, sectionRef };
};
