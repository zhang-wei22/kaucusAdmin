import { PublicController } from "@/exchange/controllers/public";
import { useEffect, useState } from "react";
import { UserController } from "../controllers/user";

export default function useInitializePage() {
  const [pageReady, setPageReady] = useState(false);
  const [firstRoute, setFirstRoute] = useState(true);

  useEffect(() => {
    if (pageReady || !firstRoute) return;

    setFirstRoute(false);

    const initialize = async () => {
      await Promise.all([
        await PublicController.fetchConfig(),
        await PublicController.fetch_tickers(),
        await UserController.get_balance(),
      ]);

      const checkDataReady = () => {
        return PublicController.checkState();
      };

      const interval = setInterval(() => {
        if (checkDataReady()) {
          clearInterval(interval);
          setPageReady(true);
          // PublicController.page_ready = true;
        }
      }, 100);
    };

    initialize();
  }, [pageReady, firstRoute]);

  return pageReady;
}
