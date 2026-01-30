import { mainStore } from "@/app/stores";
import { setResolution } from "@/exchange/slice/tradingViewSlice";

export class ChartController {
  store = mainStore;

  static async updateResolution(resolution: any) {
    mainStore.dispatch(setResolution(resolution));
  }

  get resolution() {
    return mainStore.getState().tradingView.resolution;
  }
}
