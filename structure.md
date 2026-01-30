kacus-frontend/
├── .gitignore
├── README.md
├── components.json
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── postcss.config.js
├── public/
│ ├── Empty State Content.png
│ ├── Kaucus1 LOGO.png
│ ├── KaucusIcon.png
│ ├── images/
│ │ ├── Star-1.png
│ │ ├── Star-2.png
│ │ ├── Star-yellow.svg
│ │ ├── Star.png
│ │ ├── Star.svg
│ │ ├── background-pattern-decorative.svg
│ │ ├── ebony-background-pattern.png
│ │ ├── ebony.png
│ │ ├── empty-message/
│ │ │ └── empty-message-icon.svg
│ │ ├── export.png
│ │ ├── export.svg
│ │ ├── kaucus-logo-with-text.svg
│ │ ├── login-side-image.png
│ │ ├── notification.png
│ │ ├── prelease0ne.png
│ │ ├── rectangular_logo.png
│ │ ├── stack-coins.svg
│ │ └── top-login-image-mobile.png
│ └── vite.svg
├── tailwind.config.js
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── yarn.lock
└── src/
├── App.css
├── App.tsx
├── Dashboard/
│ ├── dashboard.tsx
│ ├── Home.tsx
│ ├── layout.tsx
│ ├── listing.tsx
│ ├── ApiDeveloper/
│ │ ├── CreateNewKey.tsx
│ │ ├── DeleteApi.tsx
│ │ └── index.tsx
│ ├── DerivativeModule/
│ │ ├── CreateProductContract.tsx
│ │ ├── ProductContract.tsx
│ │ ├── productContractDetails.tsx
│ │ ├── tradingDetails.tsx
│ │ └── tradingPairs.tsx
│ ├── Document/
│ │ ├── DocumentModal.tsx
│ │ ├── index.tsx
│ │ └── successModal.tsx
│ ├── MarketMarker/
│ │ ├── AddInstitution.tsx
│ │ ├── AddMarker.tsx
│ │ ├── deleteMarker.tsx
│ │ └── index.tsx
│ ├── Messaging/
│ │ └── index.tsx
│ ├── privateMarket/
│ │ ├── Contact.tsx
│ │ ├── index.tsx
│ │ ├── PrivateDetailsPage.tsx
│ │ └── privateModal.tsx
│ ├── ReportAndAnalytics/
│ │ ├── index.tsx
│ │ ├── Revenue.tsx
│ │ ├── trading.tsx
│ │ └── usersKyc.tsx
│ ├── Settings/
│ │ ├── AddRoleModal.tsx
│ │ ├── index.tsx
│ │ ├── RoleManageMent.tsx
│ │ ├── SettingBody.tsx
│ │ └── withdrawLimit.tsx
│ ├── tradingMonitoring/
│ │ └── index.tsx
│ ├── UserManagement/
│ │ └── ...
│ └── WalletTreasury/
├── Layout/
│ ├── Private.tsx
│ └── Public.tsx
├── Library/
│ └── components/
├── app/
│ ├── assets/
│ │ └── icons/
│ │ ├── ArrowDown.tsx
│ │ ├── ArrowLeft.tsx
│ │ ├── ArrowRight.tsx
│ │ ├── ArrowUp.tsx
│ │ ├── ArrowUpRight.tsx
│ │ ├── BouncingDots.tsx
│ │ ├── CircleChecked.tsx
│ │ ├── CircleCheckedFilled.tsx
│ │ ├── CircularProgress.tsx
│ │ ├── EyeOpen.tsx
│ │ ├── EyeSlash.tsx
│ │ ├── Favorite.tsx
│ │ ├── Gear.tsx
│ │ ├── GoogleLogo.tsx
│ │ ├── Icon.tsx
│ │ ├── Key.tsx
│ │ ├── Mail.tsx
│ │ ├── PadLock.tsx
│ │ ├── RotatingDualRing.tsx
│ │ ├── RotatingRing.tsx
│ │ ├── StarOutline.tsx
│ │ └── StarSolid.tsx
│ └── providers/
│ ├── index.ts
│ └── store.ts
├── assets/
│ ├── icons/
│ │ ├── ArrowDown.tsx
│ │ ├── ArrowLeft.tsx
│ │ ├── ArrowRight.tsx
│ │ ├── ArrowUp.tsx
│ │ ├── ArrowUpRight.tsx
│ │ ├── BouncingDots.tsx
│ │ ├── CircleChecked.tsx
│ │ ├── CircleCheckedFilled.tsx
│ │ ├── CircularProgress.tsx
│ │ ├── EyeOpen.tsx
│ │ ├── EyeSlash.tsx
│ │ ├── Favorite.tsx
│ │ ├── Gear.tsx
│ │ ├── GoogleLogo.tsx
│ │ ├── Icon.tsx
│ │ ├── Key.tsx
│ │ ├── Mail.tsx
│ │ ├── PadLock.tsx
│ │ ├── RotatingDualRing.tsx
│ │ ├── RotatingRing.tsx
│ │ ├── StarOutline.tsx
│ │ ├── StarSolid.tsx
│ │ └── navicon1.svg
│ └── react.svg
├── components/
│ ├── ActionMenu.tsx
│ ├── AddNewAdmin.tsx
│ ├── AdminTable.tsx
│ ├── EditFormAdmin.tsx
│ ├── Header.tsx
│ ├── listingFuture.tsx
│ ├── listingSpot.tsx
│ ├── navbar.tsx
│ └── ui/
│ ├── button.tsx
│ ├── switch.tsx
│ └── ListingModal/
│ ├── listSpot.tsx
│ └── listingFutures.tsx
├── entities/
│ └── user/
│ ├── api/
│ │ ├── index.ts
│ │ └── userApi.ts
│ ├── lib/
│ │ ├── index.ts
│ │ └── userLocalStorageActions.ts
│ └── model/
│ ├── index.ts
│ ├── thunks.ts
│ ├── types.ts
│ └── userSlice.ts
├── exchange/
│ ├── client/
│ │ ├── helpers.ts
│ │ └── index.ts
│ ├── config.ts
│ ├── controllers/
│ │ ├── chart/
│ │ │ └── index.ts
│ │ ├── public/
│ │ │ └── index.ts
│ │ ├── trade/
│ │ │ ├── getters_setters.ts
│ │ │ ├── helpers.ts
│ │ │ └── index.ts
│ │ └── websocket/
│ │ └── index.ts
│ ├── generator/
│ │ └── index.ts
│ ├── hooks/
│ │ └── useInitializePage.ts
│ └── slice/
│ ├── balanceSlice.ts
│ ├── marketSlice.ts
│ ├── publicSlice.ts
│ ├── tradeSlice.ts
│ └── tradingViewSlice.ts
├── features/
│ └── auth/
│ ├── emailVerification/
│ │ ├── model/
│ │ │ ├── index.ts
│ │ │ └── useVerifiy.ts
│ │ └── ui/
│ │ ├── VerifyForm.tsx
│ │ └── index.ts
│ ├── forgetPassword/
│ │ ├── model/
│ │ │ ├── index.ts
│ │ │ └── useForgetPassword.ts
│ │ └── ui/
│ │ ├── SendPasswordResetLinkForm.tsx
│ │ └── index.ts
│ ├── login/
│ │ ├── locales/
│ │ │ ├── en.json
│ │ │ └── fr.json
│ │ ├── model/
│ │ │ ├── index.ts
│ │ │ └── useLogin.ts
│ │ └── ui/
│ │ ├── AuthForm.tsx
│ │ └── index.ts
│ ├── register/
│ │ ├── model/
│ │ │ ├── index.ts
│ │ │ └── useRegister.ts
│ │ └── ui/
│ │ ├── RegisterForm.tsx
│ │ └── index.ts
│ └── setNewPassword/
│ ├── model/
│ │ ├── index.ts
│ │ └── useSetNewPassword.ts
│ └── ui/
│ ├── SetNewPasswordForm.tsx
│ └── components/
│ └── SuccessFragment.tsx
├── index.css
├── lib/
│ └── utils.ts
├── main.tsx
├── pages/
│ └── (empty)
├── shared/
│ ├── api/
│ ├── client/
│ │ ├── helpers.ts
│ │ └── index.ts
│ ├── config/
│ │ ├── config.ts
│ │ ├── i18n/
│ │ │ └── i18n.ts
│ │ ├── index.ts
│ │ ├── routes.ts
│ │ └── wsConfig.ts
│ ├── lib/
│ │ ├── chart/
│ │ │ ├── TradingViewChart.tsx
│ │ │ ├── colors.ts
│ │ │ ├── config.ts
│ │ │ ├── getUrl.ts
│ │ │ └── tradingview_datafeed.ts
│ │ ├── clickable/
│ │ │ └── Clickable.tsx
│ │ ├── navigator/
│ │ │ └── Go.tsx
│ │ └── store/
│ │ ├── create-store.ts
│ │ ├── getUrl.ts
│ │ ├── idb-storage.ts
│ │ ├── index.ts
│ │ ├── persist.ts
│ │ ├── reset.ts
│ │ └── withPersist.ts
│ ├── model/
│ │ └── app-store.ts
│ └── ui/
│ └── Layout/ (empty)
└── widgets/ (empty)
