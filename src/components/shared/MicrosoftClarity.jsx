"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Clarity from "@microsoft/clarity";

const CLARITY_PROJECT_ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;

export default function MicrosoftClarity() {
  const pathname = usePathname();
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current || !CLARITY_PROJECT_ID) return;
    if (pathname?.startsWith("/admin") || pathname?.startsWith("/login")) return;

    Clarity.init(CLARITY_PROJECT_ID);
    initializedRef.current = true;
  }, [pathname]);

  return null;
}
