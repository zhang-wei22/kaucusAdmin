import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface MarketState {
  market: ContixsTypes.Market | null;
}

const initialState: MarketState = {
  market: null,
};

export const marketSlice = createSlice({
  name: "market",
  initialState,
  reducers: {
    setMarket: (state, { payload }: PayloadAction<ContixsTypes.Market>) => {
      state.market = payload;
    },
    updateMarket: (
      state,
      { payload }: PayloadAction<Partial<ContixsTypes.Market>>
    ) => {
      if (state.market) {
        state.market = { ...state.market, ...payload };
      }
    },
    clearMarket: (state) => {
      state.market = null;
    },
  },
});

export const { setMarket, updateMarket, clearMarket } = marketSlice.actions;

export default marketSlice.reducer;
