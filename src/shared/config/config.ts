import getUrl from "../lib/store/getUrl";

const nameEX = "Contixs";

export const Config = {
  nameEX,
  default_market: "dgtngn",
  api: {
    url: getUrl(false) + "/api/v2/",
    ws: {
      public: getUrl(true) + "/api/v2/websocket/public",
      private:
        getUrl(true) +
        "/api/v2/websocket/private?stream=order&stream=trade&stream=balance",
    },
  },
  finex: true,
  recaptcha: {
    sitekey: "6Lfy54QbAAAAAF68FeH5PNbvm1aeMbE1goAPx4F6",
  },
  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  SESSION_KEY: "ALLOW-ALL", // For use on exchange
};
