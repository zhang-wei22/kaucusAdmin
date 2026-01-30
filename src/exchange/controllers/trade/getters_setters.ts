import { AppDispatch, mainStore, RootState } from "@/app/stores";
import { Config } from "@/exchange/config";
import { setMarket } from "@/exchange/slice/marketSlice";
import { setTrades } from "@/exchange/slice/tradeSlice";

// Local type definitions
interface Market {
  id: string;
  name: string;
  [key: string]: any;
}

interface PublicTrade {
  id: string | number;
  price: number | string;
  amount: number | string;
  [key: string]: any;
}

export default class GettersSetters {
  store = mainStore;

  get market(): Market {
    const state: RootState = this.store.getState();
    return state.market?.market!;
  }

  set market(market: Market) {
    (this.store.dispatch as AppDispatch)(setMarket(market as any));
    localStorage.setItem("market", market.id);
  }

  set trades(trades: PublicTrade[]) {
    const sortedTrades = [...trades].sort((a, b) => Number(b.id) - Number(a.id));

    (this.store.dispatch as AppDispatch)(setTrades(sortedTrades as any));

    const latest_trade = sortedTrades[0];
    if (!latest_trade) return;

    const state: RootState = this.store.getState();
    const market = state.market?.market;

    document.title = `${latest_trade.price} - ${market?.name?.toUpperCase() || ''} - ${
      Config.nameEX
    }`;
  }
}
