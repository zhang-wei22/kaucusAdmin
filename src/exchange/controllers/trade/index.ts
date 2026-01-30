import { mainStore } from "@/app/stores";
import { addTrade } from "@/exchange/slice/publicSlice";
import { PublicController } from "../public";

export class TradeController {
  store = mainStore;

  static add_trade(trade: ContixsTypes.PublicTrade) {
    // document.title = `${trade.price} - ${this.market.name.toUpperCase()} - ${config.nameEX}`;
    // PublicController.update_ticker_price(trade.market, trade.price);
    PublicController.update_ticker_price(trade.market, trade.price);

    mainStore.dispatch(addTrade(trade));
  }
}
