interface PseudocodePanelProps {
  lines: string[];
  activeLine: number;
  algorithmName: string;
}

export function PseudocodePanel({
  lines,
  activeLine,
  algorithmName,
}: PseudocodePanelProps) {
  return (
    <section
      id="pseudocode"
      aria-label={`${algorithmName} pseudocode`}
      className="scroll-mt-20 bg-white border border-slate-200 rounded-xl flex flex-col h-full"
    >
      <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
        <h2 className="text-base font-semibold text-slate-900">Pseudocode</h2>
        <span className="font-mono text-xs text-slate-500 tabular-nums">
          Line {activeLine} of {lines.length}
        </span>
      </div>

      <div className="p-4 flex-1">
        <ol className="flex flex-col gap-0.5 font-mono text-[12.5px] leading-relaxed">
          {lines.map((line, idx) => {
            const lineNumber = idx + 1;
            const isActive = lineNumber === activeLine;
            const formattedLine = line.replace(/^ +/, (spaces) =>
              ' '.repeat(Math.ceil(spaces.length / 2))
            );
            return (
              <li
                key={lineNumber}
                data-active-line={isActive ? 'true' : 'false'}
                className={`flex items-start gap-2.5 px-2.5 py-1.5 rounded-md transition-colors duration-150 ${
                  isActive
                    ? 'bg-blue-600 text-white font-medium'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span
                  className={`w-5 text-right select-none shrink-0 tabular-nums text-xs pt-0.5 ${
                    isActive ? 'text-blue-100' : 'text-slate-400'
                  }`}
                >
                  {lineNumber}
                </span>
                <span className="whitespace-pre-wrap break-words min-w-0">
                  {formattedLine}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
