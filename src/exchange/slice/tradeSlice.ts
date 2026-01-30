import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Local type definition
interface PublicTrade {
  id: string;
  price: number | string;
  amount: number | string;
  [key: string]: any;
}

export interface TradeState {
  trade: PublicTrade[] | null;
}

const initialState: TradeState = {
  trade: null,
};

export const marketSlice = createSlice({
  name: "market",
  initialState,
  reducers: {
    setTrades: (
      state,
      { payload }: PayloadAction<PublicTrade[]>
    ) => {
      state.trade = payload;
    },
    updateTrades: (
      state,
      { payload }: PayloadAction<Partial<PublicTrade>>
    ) => {
      if (state.trade) {
        state.trade = { ...state.trade, ...payload } as any;
      }
    },
    clearTrades: (state) => {
      state.trade = null;
    },
  },
});

export const { setTrades, updateTrades, clearTrades } = marketSlice.actions;

export default marketSlice.reducer;
