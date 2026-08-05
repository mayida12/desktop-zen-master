import { FileText, Download } from "lucide-react";
import { WindowFrame } from "./window-frame";

export function ResumeWindow() {
  return (
    <WindowFrame
      title={
        <>
          <FileText className="size-3.5" aria-hidden />
          <span>/</span>
          <span className="text-foreground">resume.pdf</span>
        </>
      }
      toolbar={
        <div className="flex items-center gap-2">
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <Download className="size-3" />
            Download
          </a>
        </div>
      }
      status="Updated Aug 2026"
    >
      <iframe src="/resume.pdf" title="Resume PDF" className="h-full w-full" />
    </WindowFrame>
  );
}
