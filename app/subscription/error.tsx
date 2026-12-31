"use client";

import RouteError from "@/components/RouteError";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <RouteError
      error={error}
      message="Failed to load subscription options. Please try again."
      retry={retry}
    />
  );
}
