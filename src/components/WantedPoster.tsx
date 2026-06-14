"use client";

/** Old-west "WANTED" poster — typographic, with an empty "camera-shy" frame. */
export default function WantedPoster() {
  return (
    <aside className="mt-6 border-2 border-[var(--rule)]">
      <div className="m-1.5 border border-[var(--rule)] px-4 py-5 text-center">
        <p className="kicker">By order of The Daily Commit</p>

        <h3 className="headline mt-1 text-5xl tracking-tight">WANTED</h3>
        <p className="kicker text-primary">— Dead or Alive —</p>

        {/* deliberately empty mugshot frame */}
        <div className="mx-auto my-4 flex h-28 w-28 items-center justify-center border-2 border-[var(--rule)] p-2">
          <span className="byline text-xs leading-tight">
            No photograph
            <br />
            on record.
            <br />
            Suspect is
            <br />
            camera-shy.
          </span>
        </div>

        <p className="headline text-xl leading-none">&ldquo;The Engineer&rdquo;</p>
        <p className="byline mt-1 text-sm">alias Yash Kumar</p>

        <div className="my-4 border-t border-dashed border-[var(--rule)]" />

        <p className="kicker">Reward</p>
        <p className="mt-1 text-sm">One genuinely interesting problem to solve.</p>

        <p className="kicker mt-4">New Delhi Territory · MMXXVI</p>
      </div>
    </aside>
  );
}
