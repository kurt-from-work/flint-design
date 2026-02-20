"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SurfacesRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/overlays");
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-muted-foreground">Redirecting to Overlays&hellip;</p>
    </div>
  );
}
