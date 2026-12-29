const CHANNEL_NAME = "aiyselle_realtime_v1";

export function publishRealtime(type, payload) {
  if (typeof window === "undefined") return;
  try {
    if ("BroadcastChannel" in window) {
      const ch = new BroadcastChannel(CHANNEL_NAME);
      ch.postMessage({ type, payload, ts: Date.now() });
      ch.close();
    }
  } catch {
    // ignore BroadcastChannel errors
  }
}

export function subscribeRealtime(onMessage) {
  if (typeof window === "undefined") return () => {};
  let ch = null;
  const handleChannel = (e) => {
    if (e?.data?.type) onMessage(e.data);
  };
  try {
    if ("BroadcastChannel" in window) {
      ch = new BroadcastChannel(CHANNEL_NAME);
      ch.addEventListener("message", handleChannel);
    }
  } catch {
    // ignore
  }
  return () => {
    if (ch) {
      ch.removeEventListener("message", handleChannel);
      ch.close();
    }
  };
}
