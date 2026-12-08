import { jsPDF } from 'jspdf';
import { SCHOOL_INFO } from '../data/questions';

export interface PdfReportItem {
  section: string;
  no: number;
  question: string;
  chosenText: string;
  correctText: string;
  isCorrect: boolean;
}

export interface PdfReportInput {
  subjectName: string;
  subjectShort: string;
  studentName: string;
  absen: string;
  kelas: string;
  modeLabel: string;
  completedAtText: string;
  mcRight: number;
  mcTotal: number;
  mcPoints: number;
  essayRight: number;
  essayTotal: number;
  essayPoints: number;
  finalScore: number;
  gradeLabel: string;
  items: PdfReportItem[];
}

function toSafePdfText(input: string): string {
  return input
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2026/g, '...')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u00b7/g, '|')
    .replace(/[^\x20-\xFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function downloadResultsPdf(data: PdfReportInput): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2;
  let y = 16;

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > 280) {
      doc.addPage();
      y = 18;
    }
  };

  // School Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 118, 110);
  doc.text(toSafePdfText(SCHOOL_INFO.foundation.toUpperCase()), pageWidth / 2, y, {
    align: 'center',
  });

  y += 5.5;
  doc.setFontSize(14);
  doc.setTextColor(15, 23, 42);
  doc.text(toSafePdfText(SCHOOL_INFO.schoolName.toUpperCase()), pageWidth / 2, y, {
    align: 'center',
  });

  y += 4.5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text(toSafePdfText(SCHOOL_INFO.address), pageWidth / 2, y, {
    align: 'center',
  });

  y += 3.5;
  doc.setDrawColor(15, 118, 110);
  doc.setLineWidth(0.6);
  doc.line(marginX, y, pageWidth - marginX, y);
  doc.setLineWidth(0.2);
  doc.line(marginX, y + 1.2, pageWidth - marginX, y + 1.2);

  y += 7.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text(
    toSafePdfText(`LAPORAN HASIL ${SCHOOL_INFO.examTitle.toUpperCase()}`),
    pageWidth / 2,
    y,
    { align: 'center' }
  );

  y += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(51, 65, 85);
  doc.text(
    toSafePdfText(`${data.subjectName} | ${SCHOOL_INFO.academicYear}`),
    pageWidth / 2,
    y,
    { align: 'center' }
  );

  y += 6;

  // Identity & Score Summary Box
  const boxHeight = 32;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.3);
  doc.roundedRect(marginX, y, contentWidth, boxHeight, 2.5, 2.5, 'FD');

  // Right score highlight panel inside box
  const scoreBoxW = 46;
  const scoreBoxX = pageWidth - marginX - scoreBoxW - 3;
  doc.setFillColor(240, 253, 250);
  doc.setDrawColor(153, 246, 228);
  doc.roundedRect(scoreBoxX, y + 3, scoreBoxW, boxHeight - 6, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(17, 94, 89);
  doc.text('NILAI AKHIR', scoreBoxX + scoreBoxW / 2, y + 9, { align: 'center' });

  doc.setFontSize(22);
  doc.setTextColor(15, 118, 110);
  doc.text(String(data.finalScore), scoreBoxX + scoreBoxW / 2, y + 19.5, {
    align: 'center',
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(17, 94, 89);
  doc.text(toSafePdfText(data.gradeLabel), scoreBoxX + scoreBoxW / 2, y + 25.5, {
    align: 'center',
  });

  // Left identity details
  const infoX = marginX + 4;
  let infoY = y + 7.5;
  const labelW = 28;
  const rows: Array<[string, string]> = [
    ['Nama Siswa', data.studentName],
    ['No. Absen / Kelas', `${data.absen} / ${data.kelas}`],
    ['Mode / Waktu', `${data.modeLabel} | ${data.completedAtText}`],
    [
      'Rincian Benar',
      `PG: ${data.mcRight}/${data.mcTotal} (${data.mcPoints} poin) | Isian: ${data.essayRight}/${data.essayTotal} (${data.essayPoints} poin)`,
    ],
  ];

  rows.forEach(([label, val]) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text(label, infoX, infoY);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(toSafePdfText(`: ${val}`), infoX + labelW, infoY, {
      maxWidth: scoreBoxX - infoX - labelW - 4,
    });
    infoY += 6;
  });

  y += boxHeight + 8;

  // Review Section Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text('PEMBAHASAN JAWABAN', marginX, y);
  y += 5;

  data.items.forEach((item) => {
    const qText = toSafePdfText(`${item.section} No. ${item.no}: ${item.question}`);
    const qLines = doc.splitTextToSize(qText, contentWidth - 26);

    const ansText = toSafePdfText(`Jawaban: ${item.chosenText}`);
    const ansLines = doc.splitTextToSize(ansText, contentWidth - 8);

    const keyLines = item.isCorrect
      ? []
      : doc.splitTextToSize(
          toSafePdfText(`Kunci jawaban: ${item.correctText}`),
          contentWidth - 8
        );

    const itemHeight =
      5 + qLines.length * 4.2 + ansLines.length * 4 + keyLines.length * 4 + 4;
    ensureSpace(itemHeight);

    // Subtle row border
    doc.setDrawColor(226, 232, 240);
    doc.setFillColor(item.isCorrect ? 255 : 254, item.isCorrect ? 255 : 242, item.isCorrect ? 255 : 242);
    doc.roundedRect(marginX, y, contentWidth, itemHeight - 2, 1.5, 1.5, 'FD');

    let lineY = y + 4.8;

    // Status tag at top right
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    if (item.isCorrect) {
      doc.setTextColor(21, 128, 61);
      doc.text('BENAR', pageWidth - marginX - 3, lineY, { align: 'right' });
    } else {
      doc.setTextColor(185, 28, 28);
      doc.text('SALAH', pageWidth - marginX - 3, lineY, { align: 'right' });
    }

    // Question text
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(qLines, marginX + 3, lineY);
    lineY += qLines.length * 4.2 + 1;

    // Chosen answer
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(item.isCorrect ? 21 : 153, item.isCorrect ? 128 : 27, item.isCorrect ? 61 : 27);
    doc.text(ansLines, marginX + 3, lineY);
    lineY += ansLines.length * 4;

    // Answer key if wrong
    if (keyLines.length > 0) {
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(15, 118, 110);
      doc.text(keyLines, marginX + 3, lineY);
    }

    y += itemHeight;
  });

  const safeName = data.studentName.replace(/[^a-zA-Z0-9_-]/g, '_') || 'Siswa';
  doc.save(`Laporan_Hasil_${data.subjectShort}_${safeName}.pdf`);
}
