"use client";

import { useEffect } from "react";
import { scheduleOnInteractionOrLoad } from "@/lib/hooks";

export default function ClarityProvider() {
  useEffect(() => {
    return scheduleOnInteractionOrLoad(async () => {
      try {
        const { default: Clarity } = await import("@microsoft/clarity");
        Clarity.init("wlfzu32jnz");
      } catch (err) {
        console.warn("Clarity initialization deferred or blocked:", err);
      }
    }, 12000);
  }, []);

  return null;
}
