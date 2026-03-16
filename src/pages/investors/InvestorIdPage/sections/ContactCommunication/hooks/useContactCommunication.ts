import { useEffect, useState, useRef } from "react";
import { CONTACT } from "@/features/investorId/contacts/lib/Contactsapi";
import { ContactProfile } from "@/features/investorId/contacts/lib/contacts.types";

interface UseContactCommunicationReturn {
  contactDetail: ContactProfile | null;
  loading: boolean;
  error: string | null;
  sectionRef: React.RefObject<HTMLDivElement>;
}

export const useContactCommunication = (
  memberId?: number,
): UseContactCommunicationReturn => {
  const [contactDetail, setContactDetail] = useState<ContactProfile | null>(
    null,
  );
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
            const data = await CONTACT(memberId);

            if (mounted) {
              if (data && data.data) {
                setContactDetail(data.data);
              } else {
                setError("No contact data found for this investor");
              }
            }
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
          } catch (err) {
            if (mounted) {
              setError("Failed to fetch contact information");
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

  return { contactDetail, loading, error, sectionRef };
};
