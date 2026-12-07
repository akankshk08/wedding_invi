import { useEffect, useState } from "react";

const query = "(orientation: portrait)";

export function useOrientation() {
  const get = () => (window.matchMedia(query).matches ? "portrait" : "landscape");
  const [orientation, setOrientation] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setOrientation(get());
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return orientation;
}
