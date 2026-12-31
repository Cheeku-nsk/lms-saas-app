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
      message="Failed to fetch companions. Please try again."
      retry={retry}
    />
  );
}
