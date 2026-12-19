import { useCallback, useEffect, useState } from "react";

import { makeCaptcha, type CaptchaChallenge } from "@/lib/form-rules";

/** The challenge is drawn in the browser after hydration, so server and client markup match. */
export function useCaptcha() {
  const [challenge, setChallenge] = useState<CaptchaChallenge | null>(null);
  const [answer, setAnswer] = useState("");

  const refresh = useCallback(() => {
    setChallenge(makeCaptcha(Math.random));
    setAnswer("");
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { challenge, answer, setAnswer, refresh };
}
