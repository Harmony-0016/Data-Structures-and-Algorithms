import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { AlgorithmDefinition, CodeLanguage } from '../engine/types';

interface CodeImplementationPanelProps {
  algorithm: AlgorithmDefinition;
}

const LANGUAGES: Array<{ id: CodeLanguage; label: string; filename: string }> = [
  { id: 'java', label: 'Java', filename: 'Solution.java' },
  { id: 'python', label: 'Python', filename: 'solution.py' },
  { id: 'c', label: 'C', filename: 'solution.c' },
];

const KEYWORDS: Record<CodeLanguage, Set<string>> = {
  java: new Set([
    'public', 'private', 'static', 'class', 'record', 'int', 'long', 'boolean',
    'void', 'if', 'else', 'while', 'for', 'return', 'new', 'import', 'continue',
    'break', 'null', 'true', 'false', 'final', 'this',
  ]),
  python: new Set([
    'def', 'class', 'return', 'if', 'elif', 'else', 'while', 'for', 'in',
    'not', 'and', 'or', 'is', 'None', 'True', 'False', 'from', 'import',
    'break', 'continue', 'self',
  ]),
  c: new Set([
    'int', 'size_t', 'void', 'bool', 'long', 'double', 'const', 'static',
    'typedef', 'struct', 'if', 'else', 'while', 'for', 'return', 'break',
    'continue', 'true', 'false', 'NULL', 'sizeof',
  ]),
};

function renderHighlightedLine(line: string, lang: CodeLanguage) {
  const trimmed = line.trim();
  if (
    trimmed.startsWith('//') ||
    trimmed.startsWith('#include') ||
    trimmed.startsWith('#define')
  ) {
    return <span className="text-slate-400">{line}</span>;
  }

  const tokens = line.split(/(\s+|[()[\]{}.,;:<>=+\-*/&!|]+)/);
  const kw = KEYWORDS[lang];

  return tokens.map((tok, i) => {
    if (!tok) return null;
    if (kw.has(tok)) {
      return (
        <span key={i} className="text-sky-300 font-medium">
          {tok}
        </span>
      );
    }
    if (/^\d+$/.test(tok)) {
      return (
        <span key={i} className="text-amber-300">
          {tok}
        </span>
      );
    }
    if (/^".*"$/.test(tok)) {
      return (
        <span key={i} className="text-emerald-300">
          {tok}
        </span>
      );
    }
    return <span key={i}>{tok}</span>;
  });
}

export function CodeImplementationPanel({
  algorithm,
}: CodeImplementationPanelProps) {
  const [language, setLanguage] = useState<CodeLanguage>('java');
  const [copied, setCopied] = useState(false);

  const code = algorithm.code[language];
  const lines = code.split('\n');
  const currentLangMeta = LANGUAGES.find((l) => l.id === language)!;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section
      id="implementations"
      aria-label="Code implementations"
      className="scroll-mt-20 bg-white border border-slate-200 rounded-xl overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Code Implementation
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {algorithm.name} · {currentLangMeta.label} · {lines.length} lines
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div
            role="tablist"
            aria-label="Programming language"
            className="inline-flex items-center p-1 bg-slate-100 rounded-lg"
          >
            {LANGUAGES.map((lang) => {
              const active = language === lang.id;
              return (
                <button
                  key={lang.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setLanguage(lang.id);
                    setCopied(false);
                  }}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                <span>Copy Code</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="bg-[#0F172A] text-slate-100 p-5 overflow-x-auto">
        <pre
          data-testid="code-block"
          data-language={language}
          className="font-mono text-[13px] leading-6 tracking-[0.01em]"
        >
          <code>
            {lines.map((line, i) => (
              <div key={i} className="flex">
                <span className="w-8 pr-4 text-right text-slate-500 select-none shrink-0 tabular-nums">
                  {i + 1}
                </span>
                <span className="whitespace-pre">
                  {renderHighlightedLine(line, language)}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </section>
  );
}
