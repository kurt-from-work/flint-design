"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function TypographyRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/text-code");
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-muted-foreground">Redirecting to Text &amp; Code&hellip;</p>
    </div>
  );
}
