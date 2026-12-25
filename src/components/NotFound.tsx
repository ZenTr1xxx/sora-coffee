interface NotFoundProps {
  onGoHome: () => void;
}

export function NotFound({ onGoHome }: NotFoundProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FFFFFF] px-4 py-24">
      <div className="flex max-w-[480px] flex-col items-center text-center">
        <svg
          aria-hidden="true"
          width="32"
          height="32"
          viewBox="0 0 32 32"
          className="mb-6"
        >
          <path
            d="M6 21a10 10 0 0 1 20 0"
            fill="none"
            stroke="#1E71BA"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <line
            x1="5"
            y1="21"
            x2="27"
            y2="21"
            stroke="#1E71BA"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>

        <p className="caption-4 text-[#55606C] tabular-nums">404</p>
        <h1 className="heading-3 mt-2 text-[#11161C]">Page not found</h1>
        <p className="body-3 mt-4 text-[#55606C]">
          That link is not on our Santa Barbara map. Return to the main room for
          daily hours, menu highlights, and Point 02 updates.
        </p>

        <button
          type="button"
          onClick={onGoHome}
          className="button-md mt-8 inline-flex cursor-pointer items-center justify-center rounded-full bg-[#1E71BA] px-6 py-3 text-white transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#185E9C] active:scale-[0.98]"
        >
          Back to Sora
        </button>
      </div>
    </main>
  );
}
