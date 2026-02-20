"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function InputsRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/forms");
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-muted-foreground">Redirecting to Forms &amp; Input&hellip;</p>
    </div>
  );
}
