"use client";

interface Props {
  kicker: string;
  title: string;
}

/** Newspaper section banner: thick rule + centered kicker + headline. */
export default function SectionBanner({ kicker, title }: Props) {
  return (
    <div className="mb-6 border-t-[3px] border-[var(--rule)] pt-3">
      <div className="flex items-center gap-4">
        <span className="h-px flex-1 bg-[var(--rule)]" />
        <span className="kicker text-primary">{kicker}</span>
        <span className="h-px flex-1 bg-[var(--rule)]" />
      </div>
      <h2 className="headline mt-2 text-center text-4xl sm:text-5xl">{title}</h2>
    </div>
  );
}
