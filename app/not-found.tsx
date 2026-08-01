import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-panel">
        <Link className="not-found-brand" href="/" aria-label="MEDO food home">
          MEDO<span aria-hidden="true">.</span>
        </Link>

        <div className="not-found-code" aria-hidden="true">
          404
        </div>

        <div className="not-found-copy">
          <p className="not-found-kicker">Wrong turn · good appetite</p>
          <h1>
            This page
            <strong>got eaten.</strong>
          </h1>
          <p>
            Nothing is served at this address. Head back for smashed burgers,
            loaded fries and the loud stuff.
          </p>
          <Link className="button button-dark not-found-button" href="/">
            Back to MEDO <span aria-hidden="true">→</span>
          </Link>
        </div>

        <p className="not-found-stamp" aria-hidden="true">
          No quiet
          <br />
          404s
        </p>
      </div>
    </main>
  );
}
