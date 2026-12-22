import { draftMode } from "next/headers";

/** Solo aparece en modo borrador. Va dentro de <Suspense> porque lee una cookie. */
export async function DraftBanner() {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;
  return (
    <div
      role="status"
      className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-4 rounded-full bg-fg px-5 py-2.5 text-sm text-bg"
    >
      Previewing drafts
      <form action="/api/draft/disable" method="post">
        <button type="submit" className="font-semibold underline underline-offset-4">
          Exit
        </button>
      </form>
    </div>
  );
}
