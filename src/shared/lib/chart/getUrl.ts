export default (ws = false) => {
  const isProd = window.location.hostname !== "localhost";
  if (isProd) {
    const url = "www.cubegroup.io";
    return ws === true ? "wss://" + url : "https://" + url;
  } else {
    const url = "www.cubegroup.io";
    return ws === true ? "ws://" + url : "https://" + url;
  }
};
