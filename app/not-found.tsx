import Link from "next/link";

export default function NotFound() {
  return (
    <div className="panel p-6">
      <div className="text-xs uppercase tracking-[0.24em] text-accent">404</div>
      <h1 className="mt-2 text-2xl text-text">No such path</h1>
      <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
        The requested workspace was not mounted. Use the filesystem pane, `ls`, or return to the root workspace.
      </p>
      <Link href="/" className="mt-4 inline-block border border-line px-3 py-2 text-sm hover:border-accent">
        return /home/vaibhav
      </Link>
    </div>
  );
}
