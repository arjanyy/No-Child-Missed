export function ApiBanner({
  fromApi,
  error,
}: {
  fromApi: boolean;
  error?: string | null;
}) {
  if (fromApi) {
    return (
      <p className="text-xs font-medium text-emerald-700">
        ● Të dhënat nga API (backend)
      </p>
    );
  }
  if (error) {
    return (
      <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900 ring-1 ring-inset ring-amber-200">
        {error} — po shfaqen të dhënat lokale demo.
      </p>
    );
  }
  return null;
}
