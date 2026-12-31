"use client";

import { BeatLoader } from "react-spinners";

interface RouteLoadingProps {
  message: string;
}

const RouteLoading = ({ message }: RouteLoadingProps) => (
  <div
    className="flex min-h-[50vh] flex-col items-center justify-center gap-5 text-center"
    role="status"
    aria-live="polite"
  >
    <div className="flex min-h-32 min-w-64 flex-col items-center justify-center gap-5 rounded-4xl border border-black bg-white px-8 py-7 shadow-sm">
      <BeatLoader color="#fe5933" size={12} margin={5} speedMultiplier={0.8} />
      <p className="text-lg font-semibold">{message}</p>
    </div>
    <span className="sr-only">Please wait</span>
  </div>
);

export default RouteLoading;
