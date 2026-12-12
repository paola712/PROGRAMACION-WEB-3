import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// Genera un reporte PDF con tabla. columns: [{label, name}]
export function exportPdf(title, columns, rows, filename = 'reporte.pdf') {
  const doc = new jsPDF();
  doc.setFontSize(16); doc.setTextColor(10, 42, 94);
  doc.text('SIGAE - ' + title, 14, 18);
  doc.setFontSize(9); doc.setTextColor(100);
  doc.text('Generado: ' + new Date().toLocaleString(), 14, 24);
  autoTable(doc, {
    startY: 30,
    head: [columns.map((c) => c.label)],
    body: rows.map((r) => columns.map((c) => r[c.name] ?? '')),
    headStyles: { fillColor: [21, 88, 176] },
  });
  doc.save(filename);
}
