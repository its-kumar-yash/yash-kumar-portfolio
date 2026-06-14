"use client";

const dispatches = [
  "LATE CITY EDITION",
  "OTA release adoption reaches 95% of new sessions",
  "1,100+ problems solved across competitive judges",
  "Now engineering at Urban Company, Gurugram",
  "Amazon BMS mTLS integration restores automated fulfilment",
  "6 projects currently in print — see The Projects Gazette",
  "Max LeetCode rating 1933 · Pupil on Codeforces",
  "ADS–DC parity shipped across 150+ React Native components",
];

export default function Ticker() {
  const row = (
    <span className="ticker-track">
      {[...dispatches, ...dispatches].map((d, i) => (
        <span key={i} className="inline-flex items-center">
          <span className="px-4 text-sm">{d}</span>
          <span className="text-primary">◆</span>
        </span>
      ))}
    </span>
  );

  return (
    <div className="flex h-9 items-stretch overflow-hidden border-y border-[var(--rule)] bg-foreground text-background">
      <span className="kicker flex shrink-0 items-center bg-primary px-3 leading-none text-primary-foreground">
        Newswire
      </span>
      <div className="flex flex-1 items-center overflow-hidden">{row}</div>
    </div>
  );
}
