const MarketMakerIcon = () => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10.3083 1.79219L17.8083 4.79217C18.1 4.90883 18.3333 5.25883 18.3333 5.56716V8.33383C18.3333 8.79217 17.9583 9.16717 17.5 9.16717H2.5C2.04167 9.16717 1.66667 8.79217 1.66667 8.33383V5.56716C1.66667 5.25883 1.90001 4.90883 2.19167 4.79217L9.69167 1.79219C9.85834 1.72552 10.1417 1.72552 10.3083 1.79219Z"
        stroke={location.pathname === "/MarketMarker" ? "#1570EF" : "#D1D5DB"}
        strokeWidth="1.5"
        stroke-miterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.3333 18.3333H1.66667V15.8333C1.66667 15.375 2.04167 15 2.5 15H17.5C17.9583 15 18.3333 15.375 18.3333 15.8333V18.3333Z"
        stroke={location.pathname === "/MarketMarker" ? "#1570EF" : "#D1D5DB"}
        strokeWidth="1.5"
        stroke-miterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.33333 14.9993V9.16602"
        stroke={location.pathname === "/MarketMarker" ? "#1570EF" : "#D1D5DB"}
        strokeWidth="1.5"
        stroke-miterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.66667 14.9993V9.16602"
        stroke={location.pathname === "/MarketMarker" ? "#1570EF" : "#D1D5DB"}
        strokeWidth="1.5"
        stroke-miterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 14.9993V9.16602"
        stroke={location.pathname === "/MarketMarker" ? "#1570EF" : "#D1D5DB"}
        strokeWidth="1.5"
        stroke-miterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.3333 14.9993V9.16602"
        stroke={location.pathname === "/MarketMarker" ? "#1570EF" : "#D1D5DB"}
        strokeWidth="1.5"
        stroke-miterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.6667 14.9993V9.16602"
        stroke={location.pathname === "/MarketMarker" ? "#1570EF" : "#D1D5DB"}
        strokeWidth="1.5"
        stroke-miterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M0.833332 18.334H19.1667"
        stroke={location.pathname === "/MarketMarker" ? "#1570EF" : "#D1D5DB"}
        strokeWidth="1.5"
        stroke-miterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 7.08398C10.6904 7.08398 11.25 6.52434 11.25 5.83398C11.25 5.14363 10.6904 4.58398 10 4.58398C9.30964 4.58398 8.75 5.14363 8.75 5.83398C8.75 6.52434 9.30964 7.08398 10 7.08398Z"
        stroke="#535862"
        stroke-width="1.5"
        stroke-miterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default MarketMakerIcon;
