import Link from "next/link";

export default function NotFound() {
  return (
    <main id="content" className="page-x flex min-h-[80vh] flex-col justify-center pt-28">
      <p className="eyebrow text-muted">404</p>
      <h1 className="display mt-4 text-[clamp(4rem,14vw,14rem)]">Wrong door</h1>
      <Link href="/" className="mt-10 text-lg text-accent underline underline-offset-4">
        Back to the entrance
      </Link>
    </main>
  );
}
