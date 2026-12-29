import { FileCode2, RotateCcw, Download, Sparkles, X, CheckCircle2, AlertTriangle } from 'lucide-react';

interface MarkdownEditorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  filePath: string;
  value: string;
  onChange: (next: string) => void;
  onReset: () => void;
  onTrySample?: () => void;
  parseError?: string | null;
}

export default function MarkdownEditorDrawer({
  isOpen,
  onClose,
  filePath,
  value,
  onChange,
  onReset,
  onTrySample,
  parseError,
}: MarkdownEditorDrawerProps) {
  if (!isOpen) return null;

  const handleDownload = () => {
    const blob = new Blob([value], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filePath.split('/').pop() || 'content.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 flex w-full max-w-2xl flex-col border-l border-white/15 bg-zinc-950 shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-black px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-[#FB0102]/15 text-[#FB0102]">
            <FileCode2 className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-sm tracking-wider text-white uppercase">
                Student Markdown Editor
              </span>
              <span className="rounded-sm bg-[#FB0102] px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                Live Demo
              </span>
            </div>
            <p className="font-mono text-xs text-zinc-400">{filePath}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-sm border border-white/10 p-1.5 text-zinc-400 hover:border-white/30 hover:text-white"
          aria-label="Close Markdown Editor"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Explainer Strip */}
      <div className="border-b border-white/10 bg-[#B54B4B]/12 px-5 py-3 text-xs leading-relaxed text-zinc-200">
        <strong className="text-white">Zero web-dev required:</strong> Every edit you make to this
        plain-text <code className="font-mono text-[#fca5a5]">.md</code> file updates the page behind
        this panel in real time. In production, students simply edit this file in GitHub or VS Code!
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-zinc-900/80 px-5 py-2.5">
        <div className="flex items-center gap-2 text-xs">
          {parseError ? (
            <span className="inline-flex items-center gap-1.5 text-amber-400">
              <AlertTriangle className="h-3.5 w-3.5" />
              YAML syntax warning: {parseError}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Live synced to page
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {onTrySample && (
            <button
              type="button"
              onClick={onTrySample}
              className="inline-flex items-center gap-1.5 rounded-sm bg-white/10 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-white/20 transition"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#FB0102]" />
              Try Sample Edit
            </button>
          )}
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 px-2.5 py-1.5 text-xs font-medium text-zinc-300 hover:border-white/35 hover:text-white transition"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 px-2.5 py-1.5 text-xs font-medium text-zinc-300 hover:border-white/35 hover:text-white transition"
          >
            <Download className="h-3.5 w-3.5" />
            Download .md
          </button>
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 overflow-hidden p-4">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          spellCheck={false}
          className="h-full w-full resize-none rounded-sm border border-white/15 bg-black p-4 font-mono text-xs leading-6 text-zinc-100 focus:border-[#FB0102] focus:outline-none"
        />
      </div>
    </div>
  );
}
