export default (ws = false) => {
  const isProd = window.location.hostname !== "localhost";
  if (isProd) {
    const url = document.location.host;
    if (window.location.protocol === "https:")
      return ws === true ? "wss://" + url : "https://" + url;
    else return ws === true ? "ws://" + url : "http://" + url;
  } else {
    const url = "www.cubegroup.io";
    return ws === true ? "ws://" + url : "https://" + url;
  }
};
