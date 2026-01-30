import { mainStore } from "@/app/stores";
import ApiClient from "@/exchange/client";
import { setBalance } from "@/exchange/slice/balanceSlice";
import { setLiquidity } from "@/exchange/slice/publicSlice";

export class UserController {
  store = mainStore;

  static getBalance(currency: string): number {
    const accounts: ContixsTypes.Balance[] =
      mainStore.getState().balance.balance || [];

    const account = accounts.find(
      (acc) => acc.currency.toLowerCase() === currency.toLowerCase()
    );

    return account ? parseFloat(account.balance) : 0;
  }

  static async get_balance() {
    try {
      const { data } = await new ApiClient("trade").cookieOnlyGet(
        "account/balances"
      );
      console.log(data);
      mainStore.dispatch(setBalance(data));
    } catch (error) {
      return error;
    }
  }

  static async get_liquidity_pool(symbol: string) {
    try {
      const { data } = await new ApiClient("amm").cookieOnlyGet(
        `public/liquidity?symbol=${symbol}`
      );

      mainStore.dispatch(setLiquidity(data.pair));
    } catch (error) {
      return error;
    }
  }

  static getAmountOut(
    amountIn: any,
    reserveIn: any,
    reserveOut: any,
    fee = 0.0709
  ) {
    const amountInWithFee = amountIn * (1 - fee);
    const numerator = amountInWithFee * reserveOut;
    const denominator = reserveIn + amountInWithFee;
    return numerator / denominator;
  }

  static getAmountIn(
    amountOut: any,
    reserveIn: any,
    reserveOut: any,
    fee = 0.0709
  ) {
    const numerator = reserveIn * amountOut;
    const denominator = (reserveOut - amountOut) * (1 - fee);
    return numerator / denominator;
  }

  static getPriceFromReserves(reserveA: any, reserveB: any) {
    const priceAtoB = reserveB / reserveA;
    const priceBtoA = reserveA / reserveB;
    return { priceAtoB, priceBtoA };
  }
}
