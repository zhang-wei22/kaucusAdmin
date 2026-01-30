import {AppDispatch, RootState} from "@/app/stores";

export default class Helpers {
    dispatch: AppDispatch;
    getState: () => RootState;

    constructor(store: { dispatch: AppDispatch; getState: () => RootState }) {
        this.dispatch = store.dispatch;
        this.getState = store.getState;
    }
}
