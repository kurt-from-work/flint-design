"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ThemePage() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/foundations/color");
  }, [router]);
  return null;
}
