import { useEffect, useRef } from "react";
export default function useScrollToBottom(dep) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [dep]);
  return ref;
}
