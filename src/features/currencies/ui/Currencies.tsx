import { useEffect, useState } from "react";
import ListingsSpot from "@/components/listingSpot";
import { ListingsFutures } from "@/components/listingFuture";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import ListingSpotModal from "@/components/ui/ListingModal/listSpot";
import ListingFuturesModal from "@/components/ui/ListingModal/listingFutures";
import { LIST_CURRENCIES } from "../lib/currencyApi";
import Fiat from "./Fiat";

export default function CurrencyPage() {
  const [tab, setTab] = useState<"fiat" | "assets">("fiat");
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchCUrrencies = async () => {
      const res = await LIST_CURRENCIES();
      console.log(res, "awaited currencies");
    };

    fetchCUrrencies();
  }, []);
  return (
    <div>
      <div className="max-w-7xl mx-auto ">
        <div className="flex flex-col px-3 md:px-6 py-1 md:flex-row md:items-center md:justify-between gap-4 ">
          <div>
            <h2 className="text-2xl my-4 font-semibold">Currencies</h2>
            <p className="text-sm text-gray-500">
              Manage all Currencies on the platform
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              onClick={() => setIsModalOpen(!isModalOpen)}
              className="bg-[#1570EF] text-white  rounded-md px-4 py-2 flex items-center gap-2 hover:bg-blue-700"
            >
              <Plus className="w-4 h-4" /> Add Currency
            </Button>
          </div>
        </div>

        <div className="mb-6 pt-2  border-b-2">
          <div className="flex items-center w-full gap-4 px-6">
            <button onClick={() => setTab("fiat")} className={`px-4  `}>
              Fiat
            </button>
            <button onClick={() => setTab("assets")} className={`px-4   `}>
              Assets
            </button>
          </div>
          <div
            className={`w-16 h-1 mx-7 ${
              tab === "fiat" ? "  translate-x-0" : "translate-x-20"
            } transition-all duration-300 ease-in-out  bg-blue-600  border-b-2`}
          ></div>
        </div>

        <div className="p-3 md:p-6">
          {tab === "fiat" ? <Fiat /> : <ListingsFutures />}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          {tab === "fiat" ? (
            <ListingSpotModal onClose={() => setIsModalOpen(false)} />
          ) : (
            <ListingFuturesModal onClose={() => setIsModalOpen(false)} />
          )}
        </div>
      )}
    </div>
  );
}
