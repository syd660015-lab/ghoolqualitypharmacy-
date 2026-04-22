import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

// Extend jsPDF with autotable
declare module 'jspdf' {
  interface jsPDF {
    autoTable: (options: any) => jsPDF;
  }
}

/**
 * Exports data to CSV format
 * @param headers Array of header strings
 * @param data Array of objects or arrays
 * @param fileName Name of the file to be saved
 */
export const exportToCSV = (headers: string[], data: any[][], fileName: string) => {
  const content = [
    headers.join(','),
    ...data.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
  ].join('\n');

  const blob = new Blob(['\uFEFF' + content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${fileName}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/**
 * Exports data to PDF format
 * Note: Arabic support in jsPDF requires a custom font. 
 * This implementation provides a basic structure.
 */
export const exportToPDF = (headers: string[], data: any[][], title: string, fileName: string) => {
  const doc = new jsPDF();
  
  // Add Title
  doc.setFontSize(18);
  doc.text(title, 14, 22);
  
  // Add Table
  doc.autoTable({
    head: [headers],
    body: data,
    startY: 30,
    styles: { font: 'helvetica', fontSize: 10 },
    headStyles: { fillStyle: [41, 128, 185], textColor: 255 },
    alternateRowStyles: { fillColor: [245, 245, 245] },
  });
  
  doc.save(`${fileName}.pdf`);
};
