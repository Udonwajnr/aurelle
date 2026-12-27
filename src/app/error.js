"use client";

import { useEffect } from "react";
import Button from "@/components/ui/Button";

export default function ErrorPage({ error, retry }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-svh flex-col items-start justify-center px-(--gutter) pt-(--header)">
      <h1 className="max-w-[14ch] font-display text-[clamp(3rem,8vw,8rem)] leading-none tracking-[-0.02em]">
        Something slipped.
      </h1>
      <p className="mt-6 text-lg">
        This page did not load properly. Your bag and wishlist are safe.
      </p>
      <Button type="button" onClick={() => retry()} className="mt-10">
        Try again
      </Button>
    </section>
  );
}
