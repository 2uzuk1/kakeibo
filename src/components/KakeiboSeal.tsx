export function KakeiboSeal() {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center bg-background"
    >
      <svg className="absolute size-0">
        <filter id="ink">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.3"
            numOctaves="3"
          />
          <feColorMatrix
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -9 6.7"
            result="grain"
          />
          <feComposite in="SourceGraphic" in2="grain" operator="in" />
        </filter>
      </svg>
      <p
        lang="ja"
        className="-rotate-3 rounded-[5px] border-2 border-primary px-2 py-2 font-heading text-3xl/none text-primary [writing-mode:vertical-rl] [filter:url(#ink)]"
      >
        家計簿
      </p>
    </div>
  );
}
