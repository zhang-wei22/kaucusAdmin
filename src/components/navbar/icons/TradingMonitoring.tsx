
const TradingMonitoring = () => {
  return (
    <span>
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          stroke={
            location.pathname === "/TradingMonitoring" ? "#1570EF" : "#D1D5DB"
          }
          d="M3.35 4.97435C2.29167 6.37435 1.66667 8.11602 1.66667 9.99935C1.66667 14.5993 5.4 18.3327 10 18.3327C14.6 18.3327 18.3333 14.5993 18.3333 9.99935C18.3333 5.39935 14.6 1.66602 10 1.66602"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4.16667 9.99935C4.16667 13.2243 6.775 15.8327 10 15.8327C13.225 15.8327 15.8333 13.2243 15.8333 9.99935C15.8333 6.77435 13.225 4.16602 10 4.16602"
          stroke={
            location.pathname === "/TradingMonitoring" ? "#1570EF" : "#535862"
          }
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 13.3327C11.8417 13.3327 13.3333 11.841 13.3333 9.99935C13.3333 8.15768 11.8417 6.66602 10 6.66602"
          stroke={
            location.pathname === "/TradingMonitoring" ? "#1570EF" : "#535862"
          }
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default TradingMonitoring