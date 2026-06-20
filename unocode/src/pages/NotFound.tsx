import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center">
      <span className="label-kicker">Stop Press</span>
      <h1 className="font-masthead text-7xl font-black text-ink">404</h1>
      <p className="mt-2 font-headline text-2xl text-ink">This page never went to print.</p>
      <p className="mt-2 max-w-md font-serif text-ink-soft">
        The notice you were looking for isn&rsquo;t on file. It may have been
        pulled from the edition or the address was mistyped.
      </p>
      <Link to="/" className="btn-press mt-6">
        Back to the Front Page
      </Link>
    </div>
  );
}
