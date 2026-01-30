import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface BalanceState {
  balance: ContixsTypes.Balance[] | [];
}

const initialState: BalanceState = {
  balance: [],
};

export const balanceSlice = createSlice({
  name: "balance",
  initialState,
  reducers: {
    setBalance: (state, { payload }: PayloadAction<ContixsTypes.Balance[]>) => {
      state.balance = payload;
    },
  },
});

export const { setBalance } = balanceSlice.actions;

export default balanceSlice.reducer;
