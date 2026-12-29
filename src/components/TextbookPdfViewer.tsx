import { useEffect, useMemo, useState } from 'react';
import { Download, ExternalLink, FileText, Eye } from 'lucide-react';
import { ChapterData, ClassData, SubjectData } from '../types';
import { generateTextbookPdf } from '../utils/generateTextbookPdf';

interface TextbookPdfViewerProps {
  classData: ClassData;
  subject: SubjectData;
  chapter: ChapterData;
}

export function TextbookPdfViewer({ classData, subject, chapter }: TextbookPdfViewerProps) {
  const [viewMode, setViewMode] = useState<'pdf' | 'pages'>('pdf');

  const pdfData = useMemo(() => {
    return generateTextbookPdf(classData, subject, chapter);
  }, [classData, subject, chapter]);

  useEffect(() => {
    return () => {
      URL.revokeObjectURL(pdfData.blobUrl);
    };
  }, [pdfData.blobUrl]);

  return (
    <div className="space-y-4">
      {/* Minimalist PDF Toolbar */}
      <div className="bg-[var(--color-surface)] border border-[var(--color-line)] rounded-xl p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 no-print">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-[var(--color-lime-wash)] border border-[#d6e7be] flex items-center justify-center text-[var(--color-lime-darker)] shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[var(--color-ink)] truncate">
              {pdfData.filename}
            </div>
            <div className="text-xs text-[var(--color-ink-muted)] tabular-nums">
              {chapter.textbook.bookTitle} · {pdfData.pageCount} A4 pages · Ready to read & print
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <div className="inline-flex items-center p-0.5 bg-white border border-[var(--color-line)] rounded-lg">
            <button
              onClick={() => setViewMode('pdf')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'pdf'
                  ? 'bg-[var(--color-lime-wash)] text-[var(--color-ink)] font-semibold'
                  : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
              }`}
            >
              PDF Viewer
            </button>
            <button
              onClick={() => setViewMode('pages')}
              className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'pages'
                  ? 'bg-[var(--color-lime-wash)] text-[var(--color-ink)] font-semibold'
                  : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              Page View
            </button>
          </div>

          <a
            href="https://ncert.nic.in/textbook.php"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white border border-[var(--color-line)] text-[var(--color-ink-secondary)] rounded-lg hover:bg-[var(--color-surface-alt)] transition-colors whitespace-nowrap shrink-0"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Official NCERT
          </a>

          <a
            href={pdfData.blobUrl}
            download={pdfData.filename}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[var(--color-lime-accent)] text-[var(--color-ink)] rounded-lg hover:bg-[var(--color-lime-bright)] transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            Download PDF
          </a>
        </div>
      </div>

      {/* Real Embedded PDF Viewer */}
      {viewMode === 'pdf' ? (
        <div className="space-y-2.5">
          <div className="rounded-xl overflow-hidden border border-[var(--color-line-strong)] bg-[#e8ede2]">
            <iframe
              key={pdfData.blobUrl}
              src={`${pdfData.blobUrl}#toolbar=1&navpanes=0&view=FitH`}
              title={`${chapter.textbook.bookTitle} - Chapter ${chapter.number} PDF`}
              className="w-full h-[78vh] min-h-[580px] bg-white"
            />
          </div>
          <p className="text-xs text-[var(--color-ink-muted)] text-center no-print">
            If your browser blocks inline PDF preview, switch to{' '}
            <button
              onClick={() => setViewMode('pages')}
              className="underline text-[var(--color-lime-deep)] hover:text-[var(--color-lime-darker)] cursor-pointer font-medium"
            >
              Page View
            </button>{' '}
            or click <strong>Download PDF</strong> above to open it directly.
          </p>
        </div>
      ) : (
        /* Crisp Printed A4 Book Sheet Fallback */
        <div className="space-y-6 bg-[#eef2e8] p-4 md:p-8 rounded-xl border border-[var(--color-line)]">
          {/* Cover Sheet */}
          <div className="max-w-[794px] mx-auto bg-[var(--color-lime-wash)] border border-[#cfe5ad] rounded-lg shadow-sm p-8 md:p-12 space-y-6">
            <div className="inline-block px-3 py-1 bg-[var(--color-ink)] text-white text-[11px] font-semibold tracking-wide">
              PARHAI · NCERT TEXTBOOK
            </div>
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[var(--color-lime-deep)] uppercase tracking-wider">
                {classData.label} · {subject.name} · Chapter {chapter.number}
              </div>
              <h2 className="text-3xl font-bold text-[var(--color-ink)] leading-tight">
                {chapter.title}
              </h2>
            </div>
            <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed max-w-xl">
              {chapter.summary}
            </p>
            <div className="pt-4 border-t border-[#cfe5ad] text-xs text-[var(--color-ink-secondary)] space-y-1">
              <div><strong>Book:</strong> {chapter.textbook.bookTitle}</div>
              <div>
                <strong>Includes:</strong> Learning objectives, {chapter.textbook.sections.length} textbook units, {chapter.textbook.keyTerms.length} glossary terms, and {chapter.textbook.exercises.length} solved exercises.
              </div>
            </div>
          </div>

          {/* Individual Numbered Textbook Sheets */}
          {chapter.textbook.sections.map((sec, idx) => (
            <div
              key={sec.number}
              className="max-w-[794px] mx-auto bg-white border border-[var(--color-line)] rounded-lg shadow-sm p-8 md:p-12 space-y-4"
            >
              <div className="flex items-center justify-between text-[11px] text-[var(--color-ink-muted)] pb-3 border-b border-[var(--color-line)]">
                <span>Parhai · {chapter.textbook.bookTitle}</span>
                <span className="tabular-nums">Ch {chapter.number} · Page {idx + 3} of {pdfData.pageCount}</span>
              </div>
              <h3 className="text-xl font-bold text-[var(--color-ink)]">
                <span className="font-mono text-[var(--color-lime-deep)] mr-2">{sec.number}</span>
                {sec.heading}
              </h3>
              <div className="space-y-3 text-[15px] text-[var(--color-ink-secondary)] leading-[1.75]">
                {sec.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {sec.example && (
                <div className="mt-4 p-5 rounded-lg bg-[var(--color-lime-wash)] border border-[#cfe5ad] space-y-2 text-sm">
                  <div className="font-semibold text-[var(--color-lime-darker)] text-xs uppercase tracking-wide">
                    {sec.example.title}
                  </div>
                  <p className="font-medium text-[var(--color-ink)]">{sec.example.problem}</p>
                  <p className="text-[var(--color-ink-secondary)] pt-2 border-t border-[#cfe5ad]">
                    <strong>Solution: </strong>{sec.example.solution}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
