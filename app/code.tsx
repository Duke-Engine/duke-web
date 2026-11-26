import type { ReactNode } from "react";

/** A file as an editor shows it: its name on top, numbered lines under it. */
export function CodeWindow({ file, note, children }: { file: string; note?: string; children: ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-panel shadow-2xl shadow-black/60">
      <figcaption className="flex items-center justify-between gap-4 border-b border-line px-4 py-2.5 font-mono text-xs">
        <span className="text-slate-200">{file}</span>
        {note && <span className="truncate text-mute">{note}</span>}
      </figcaption>
      <pre className="overflow-x-auto py-3 font-mono text-[13px] leading-6">{children}</pre>
    </figure>
  );
}

/** Numbered lines. `mark` lights the lines that hold it; `paint` colours one line (plain text without it). */
export function Lines({ source, mark, paint }: { source: string; mark?: string; paint?: (line: string) => ReactNode }) {
  return source.split("\n").map((line, i) => (
    <code
      key={i}
      className={`flex px-4 ${mark && line.includes(mark) ? "bg-ember/10 shadow-[inset_2px_0_0_var(--color-ember)]" : ""}`}
    >
      <span className="w-8 shrink-0 select-none text-slate-600">{i + 1}</span>
      <span className="whitespace-pre text-slate-300">{paint ? paint(line) : line}</span>
    </code>
  ));
}

/** One line of a `.duke` file: a comment, `Field = value`, a block's closing, or the word that opens a block. */
export function dukeLine(line: string): ReactNode {
  const indent = line.match(/^\s*/)![0];
  const body = line.trim();
  if (body.startsWith(";") || /^(End,?|\])$/.test(body)) return <span className="text-slate-500">{line}</span>;
  const field = body.match(/^(\w+)(\s*=\s*)(.*)$/);
  if (!field) return <>{indent}<span className="font-medium text-ember-soft">{body}</span></>;
  return (
    <>
      {indent}
      <span className="text-sky-300">{field[1]}</span>
      <span className="text-slate-500">{field[2]}</span>
      <span className={/^[\d.]+$/.test(field[3]) ? "text-amber-300" : "text-slate-200"}>{field[3]}</span>
    </>
  );
}

/** A Gradle line: only its trailing comment is dimmed. */
export function gradleLine(line: string): ReactNode {
  const at = line.indexOf("//");
  if (at < 0) return line;
  return <>{line.slice(0, at)}<span className="text-slate-500">{line.slice(at)}</span></>;
}
