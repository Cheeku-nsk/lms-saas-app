"use client";

interface RouteErrorProps {
  error: unknown;
  message: string;
  retry: () => void;
}

const RouteError = ({ error, message, retry }: RouteErrorProps) => {
  const errorMessage = error instanceof Error ? error.message : "";

  return (
    <div className="flex min-h-[50vh] items-center justify-center px-4 py-8">
      <section
        className="flex w-full max-w-xl flex-col items-center gap-4 rounded-4xl border border-black bg-white px-8 py-10 text-center shadow-sm"
        role="alert"
      >
        <h1 className="text-2xl font-bold">Something went wrong</h1>
        <p className="text-muted-foreground">{message}</p>
        {errorMessage && errorMessage !== message && (
          <p className="text-sm text-muted-foreground">{errorMessage}</p>
        )}
        <button
          className="rounded-xl bg-[#fe5933] px-5 py-2.5 font-semibold text-white transition-colors hover:bg-[#e94b28]"
          onClick={retry}
          type="button"
        >
          Try again
        </button>
      </section>
    </div>
  );
};

export default RouteError;
