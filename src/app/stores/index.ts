// Expanded stub file for legacy module compatibility
// These exports are required by legacy exchange code

export const mainStore: any = {
  getState: () => ({
    public: { markets: [], tickers: {}, trades: null },
    market: { current: null },
    balance: { balances: [] },
    tradingView: {},
    user: { isLoading: false, user: null },
  }),
  dispatch: (action: any) => action,
  subscribe: () => () => {},
};

export type RootState = ReturnType<typeof mainStore.getState>;
export type AppDispatch = typeof mainStore.dispatch;

export const useAppStore = () => ({});
export const useDispatch = () => mainStore.dispatch;
export const useSelector = (selector: (state: RootState) => any) =>
  selector(mainStore.getState());

export default mainStore;
