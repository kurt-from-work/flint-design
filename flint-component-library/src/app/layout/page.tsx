"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LayoutRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/navigation");
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-muted-foreground">Redirecting to Navigation &amp; Layout&hellip;</p>
    </div>
  );
}
