import { jsPDF } from 'jspdf';
import { ChapterData, ClassData, SubjectData } from '../types';

function toPdfSafeText(input: string): string {
  return input
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\u2022/g, '*')
    .replace(/\u00B7/g, '|')
    .replace(/\u2192/g, '->')
    .replace(/\u21D2/g, '=>')
    .replace(/\u2194/g, '<->')
    .replace(/\u00D7/g, 'x')
    .replace(/\u00F7/g, '/')
    .replace(/\u00B1/g, '+/-')
    .replace(/\u2260/g, '!=')
    .replace(/\u2264/g, '<=')
    .replace(/\u2265/g, '>=')
    .replace(/\u2248/g, '~=')
    .replace(/\u221A/g, 'sqrt')
    .replace(/\u221E/g, 'infinity')
    .replace(/\u00B0/g, ' deg')
    .replace(/\u00B2/g, '^2')
    .replace(/\u00B3/g, '^3')
    .replace(/\u2070/g, '^0')
    .replace(/\u00B9/g, '^1')
    .replace(/\u2074/g, '^4')
    .replace(/\u2075/g, '^5')
    .replace(/\u207B/g, '-')
    .replace(/\u207F/g, '^n')
    .replace(/\u2098/g, 'm')
    .replace(/\u2099/g, 'n')
    .replace(/\u2080/g, '0')
    .replace(/\u2081/g, '1')
    .replace(/\u2082/g, '2')
    .replace(/\u2083/g, '3')
    .replace(/\u2084/g, '4')
    .replace(/\u2085/g, '5')
    .replace(/\u2086/g, '6')
    .replace(/\u2087/g, '7')
    .replace(/\u00BD/g, '1/2')
    .replace(/\u00BC/g, '1/4')
    .replace(/\u00BE/g, '3/4')
    .replace(/\u2153/g, '1/3')
    .replace(/\u2154/g, '2/3')
    .replace(/\u2155/g, '1/5')
    .replace(/\u20B9/g, 'Rs. ')
    .replace(/\u03B8/g, 'theta')
    .replace(/\u03C0/g, 'pi')
    .replace(/\u03B1/g, 'alpha')
    .replace(/\u03B2/g, 'beta')
    .replace(/\u0394/g, 'Delta')
    .replace(/\u2220/g, 'angle ')
    .replace(/\u2245/g, '=~')
    .replace(/\u2212/g, '-')
    .replace(/\u2032/g, "'")
    .replace(/[^\x20-\x7E\n]/g, '');
}

export interface GeneratedTextbookPdf {
  blobUrl: string;
  filename: string;
  pageCount: number;
}

export function generateTextbookPdf(
  classData: ClassData,
  subject: SubjectData,
  chapter: ChapterData
): GeneratedTextbookPdf {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 18;
  const contentW = pageWidth - marginX * 2;
  const topY = 24;
  const bottomLimit = pageHeight - 20;

  let y = topY;

  const ensureSpace = (needed: number) => {
    if (y + needed > bottomLimit) {
      doc.addPage();
      y = topY;
    }
  };

  const writeWrapped = (
    text: string,
    opts: {
      size?: number;
      bold?: boolean;
      color?: [number, number, number];
      lineHeight?: number;
      indent?: number;
      gapAfter?: number;
    } = {}
  ) => {
    const size = opts.size ?? 10.5;
    const lineHeight = opts.lineHeight ?? size * 0.5;
    const indent = opts.indent ?? 0;
    const safe = toPdfSafeText(text);
    doc.setFont('helvetica', opts.bold ? 'bold' : 'normal');
    doc.setFontSize(size);
    const col = opts.color ?? [30, 44, 28];
    doc.setTextColor(col[0], col[1], col[2]);

    const lines = doc.splitTextToSize(safe, contentW - indent) as string[];
    for (const line of lines) {
      ensureSpace(lineHeight + 2);
      doc.text(line, marginX + indent, y);
      y += lineHeight;
    }
    if (opts.gapAfter) y += opts.gapAfter;
  };

  // --- COVER PAGE (Page 1) ---
  doc.setFillColor(242, 248, 232);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  doc.setFillColor(132, 204, 22);
  doc.rect(0, 0, pageWidth, 8, 'F');

  doc.setFillColor(20, 33, 18);
  doc.rect(marginX, 34, 62, 8.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(255, 255, 255);
  doc.text('PARHAI  |  NCERT TEXTBOOK', marginX + 4, 39.6);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(77, 124, 15);
  doc.text(
    toPdfSafeText(`${classData.label.toUpperCase()}  |  ${subject.name.toUpperCase()}`),
    marginX,
    58
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(60, 75, 57);
  doc.text(toPdfSafeText(chapter.textbook.chapterLabel), marginX, 74);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(28);
  doc.setTextColor(20, 33, 18);
  const titleLines = doc.splitTextToSize(toPdfSafeText(chapter.title), contentW) as string[];
  let titleY = 92;
  for (const line of titleLines) {
    doc.text(line, marginX, titleY);
    titleY += 12;
  }

  doc.setDrawColor(132, 204, 22);
  doc.setLineWidth(1.2);
  doc.line(marginX, titleY + 2, marginX + 48, titleY + 2);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.5);
  doc.setTextColor(60, 75, 57);
  const sumLines = doc.splitTextToSize(toPdfSafeText(chapter.summary), contentW) as string[];
  let sumY = titleY + 14;
  for (const line of sumLines) {
    doc.text(line, marginX, sumY);
    sumY += 6.2;
  }

  // Edition & Contents Summary box
  const boxY = Math.max(sumY + 18, 175);
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(214, 231, 190);
  doc.setLineWidth(0.5);
  doc.roundedRect(marginX, boxY, contentW, 56, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(77, 124, 15);
  doc.text('TEXTBOOK EDITION & CONTENTS', marginX + 8, boxY + 10);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(20, 33, 18);
  doc.text(toPdfSafeText(`Book: ${chapter.textbook.bookTitle}`), marginX + 8, boxY + 20);
  doc.text(
    toPdfSafeText(`Sections: ${chapter.textbook.sections.length} numbered units`),
    marginX + 8,
    boxY + 28
  );
  doc.text(
    toPdfSafeText(
      `Key Terms: ${chapter.textbook.keyTerms.length} glossary definitions  |  Exercises: ${chapter.textbook.exercises.length} solved Q&A`
    ),
    marginX + 8,
    boxY + 36
  );
  doc.text(
    toPdfSafeText('Prepared in Parhai minimalist white & lime study format.'),
    marginX + 8,
    boxY + 45
  );

  // --- PAGE 2: OBJECTIVES & CONTENTS ---
  doc.addPage();
  y = topY;

  writeWrapped('LEARNING OBJECTIVES', {
    size: 9.5,
    bold: true,
    color: [77, 124, 15],
    gapAfter: 2,
  });
  writeWrapped(`Chapter ${chapter.number}: ${chapter.title}`, {
    size: 16,
    bold: true,
    color: [20, 33, 18],
    lineHeight: 7.5,
    gapAfter: 4,
  });

  doc.setDrawColor(226, 232, 220);
  doc.setLineWidth(0.4);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 6;

  for (const obj of chapter.textbook.objectives) {
    writeWrapped(`*  ${obj}`, {
      size: 10.5,
      color: [45, 58, 42],
      lineHeight: 5.5,
      indent: 2,
      gapAfter: 2.5,
    });
  }

  y += 6;
  writeWrapped('IN THIS TEXTBOOK CHAPTER', {
    size: 9.5,
    bold: true,
    color: [77, 124, 15],
    gapAfter: 3,
  });

  for (const sec of chapter.textbook.sections) {
    writeWrapped(`${sec.number}   ${sec.heading}`, {
      size: 10.5,
      color: [20, 33, 18],
      lineHeight: 5.5,
      indent: 2,
      gapAfter: 1.5,
    });
  }
  writeWrapped(`Glossary   Key Terms (${chapter.textbook.keyTerms.length})`, {
    size: 10.5,
    color: [20, 33, 18],
    lineHeight: 5.5,
    indent: 2,
    gapAfter: 1.5,
  });
  writeWrapped(`Exercises  Solved Chapter Questions (${chapter.textbook.exercises.length})`, {
    size: 10.5,
    color: [20, 33, 18],
    lineHeight: 5.5,
    indent: 2,
    gapAfter: 4,
  });

  // --- TEXTBOOK CHAPTER SECTIONS ---
  for (const sec of chapter.textbook.sections) {
    doc.addPage();
    y = topY;

    writeWrapped(sec.number, {
      size: 10,
      bold: true,
      color: [77, 124, 15],
      gapAfter: 1,
    });
    writeWrapped(sec.heading, {
      size: 16,
      bold: true,
      color: [20, 33, 18],
      lineHeight: 7.2,
      gapAfter: 3,
    });
    doc.setDrawColor(132, 204, 22);
    doc.setLineWidth(0.7);
    doc.line(marginX, y, marginX + 26, y);
    y += 7;

    for (const para of sec.paragraphs) {
      writeWrapped(para, {
        size: 10.5,
        color: [45, 58, 42],
        lineHeight: 5.8,
        gapAfter: 4,
      });
    }

    if (sec.example) {
      y += 2;
      const exTitle = toPdfSafeText(sec.example.title);
      const exProb = doc.splitTextToSize(
        toPdfSafeText(`Problem: ${sec.example.problem}`),
        contentW - 12
      ) as string[];
      const exSol = doc.splitTextToSize(
        toPdfSafeText(`Solution: ${sec.example.solution}`),
        contentW - 12
      ) as string[];
      const boxH = 14 + exProb.length * 5.2 + exSol.length * 5.2 + 8;
      ensureSpace(boxH + 4);

      doc.setFillColor(242, 248, 232);
      doc.setDrawColor(200, 226, 158);
      doc.setLineWidth(0.4);
      doc.roundedRect(marginX, y, contentW, boxH, 2.5, 2.5, 'FD');

      let ey = y + 7;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(63, 98, 18);
      doc.text(exTitle, marginX + 6, ey);
      ey += 6;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(20, 33, 18);
      for (const l of exProb) {
        doc.text(l, marginX + 6, ey);
        ey += 5.2;
      }
      ey += 2;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(45, 58, 42);
      for (const l of exSol) {
        doc.text(l, marginX + 6, ey);
        ey += 5.2;
      }
      y += boxH + 6;
    }

    // Add matching rich formula / note context when present for extra textbook substance
    const matchNote = chapter.notes.sections.find((ns) => ns.heading === sec.heading);
    if (matchNote?.formula) {
      const expr = toPdfSafeText(matchNote.formula.expression);
      const mean = doc.splitTextToSize(toPdfSafeText(matchNote.formula.meaning), contentW - 12) as string[];
      const fH = 18 + mean.length * 5;
      ensureSpace(fH + 4);
      doc.setFillColor(247, 249, 245);
      doc.setDrawColor(205, 215, 195);
      doc.roundedRect(marginX, y, contentW, fH, 2, 2, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(77, 124, 15);
      doc.text(toPdfSafeText(matchNote.formula.label.toUpperCase()), marginX + 6, y + 6.5);
      doc.setFont('courier', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(20, 33, 18);
      doc.text(expr, marginX + 6, y + 12.5);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(60, 75, 57);
      let my = y + 18;
      for (const l of mean) {
        doc.text(l, marginX + 6, my);
        my += 4.8;
      }
      y += fH + 5;
    }
  }

  // --- KEY TERMS GLOSSARY ---
  doc.addPage();
  y = topY;
  writeWrapped('GLOSSARY', { size: 9.5, bold: true, color: [77, 124, 15], gapAfter: 1 });
  writeWrapped('Key Terms & Definitions', {
    size: 16,
    bold: true,
    color: [20, 33, 18],
    lineHeight: 7.5,
    gapAfter: 5,
  });

  for (const kt of chapter.textbook.keyTerms) {
    ensureSpace(16);
    writeWrapped(kt.term, { size: 11, bold: true, color: [20, 33, 18], lineHeight: 5.2 });
    writeWrapped(kt.definition, {
      size: 10,
      color: [60, 75, 57],
      lineHeight: 5.2,
      gapAfter: 3,
    });
    doc.setDrawColor(226, 232, 220);
    doc.setLineWidth(0.3);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 4;
  }

  // --- CHAPTER EXERCISES & SOLUTIONS ---
  doc.addPage();
  y = topY;
  writeWrapped('END-OF-CHAPTER PRACTICE', {
    size: 9.5,
    bold: true,
    color: [77, 124, 15],
    gapAfter: 1,
  });
  writeWrapped('Solved Chapter Exercises', {
    size: 16,
    bold: true,
    color: [20, 33, 18],
    lineHeight: 7.5,
    gapAfter: 5,
  });

  chapter.textbook.exercises.forEach((ex, idx) => {
    ensureSpace(22);
    writeWrapped(`Q${idx + 1}. ${ex.question}`, {
      size: 10.5,
      bold: true,
      color: [20, 33, 18],
      lineHeight: 5.4,
      gapAfter: 1.5,
    });
    writeWrapped(`Solution: ${ex.solution}`, {
      size: 10,
      color: [60, 75, 57],
      lineHeight: 5.2,
      indent: 3,
      gapAfter: 4.5,
    });
  });

  // --- Stamp running headers & footers on every interior page ---
  const totalPages = doc.getNumberOfPages();
  for (let p = 2; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(226, 232, 220);
    doc.setLineWidth(0.3);
    doc.line(marginX, 15, pageWidth - marginX, 15);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(93, 108, 89);
    doc.text(toPdfSafeText(`Parhai  |  ${chapter.textbook.bookTitle}`), marginX, 12.2);
    doc.text(toPdfSafeText(`Ch ${chapter.number}: ${chapter.title}`), pageWidth - marginX, 12.2, {
      align: 'right',
    });

    doc.line(marginX, pageHeight - 13, pageWidth - marginX, pageHeight - 13);
    doc.text(toPdfSafeText(`${classData.label}  |  ${subject.name}`), marginX, pageHeight - 8.5);
    doc.text(`Page ${p} of ${totalPages}`, pageWidth - marginX, pageHeight - 8.5, {
      align: 'right',
    });
  }

  const cleanSlug = `${classData.label}-${subject.name}-Ch${chapter.number}-${chapter.title}`
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 64);
  const filename = `${cleanSlug}.pdf`;
  const blob = doc.output('blob');
  const blobUrl = URL.createObjectURL(blob);

  return { blobUrl, filename, pageCount: totalPages };
}
