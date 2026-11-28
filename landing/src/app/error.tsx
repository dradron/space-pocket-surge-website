"use client";

import { useEffect } from "react";
import { ErrorScreen } from "@/components/grouped-ui/ErrorScreen";

/** Route-level error boundary, in the game's style. */
export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Route error:", error);
  }, [error]);

  return (
    <ErrorScreen
      code="Oops"
      title="Engine trouble."
      body="Something went wrong loading this page."
      onRetry={reset}
      digest={error.digest}
    />
  );
}
