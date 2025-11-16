import React from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default function CareerReport({ reportRef, filename = 'career_report.pdf' }){
  const handleDownload = async () => {
    if (!reportRef?.current) return;
    const input = reportRef.current;

    const canvas = await html2canvas(input, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');

    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    let heightLeft = pdfHeight;
    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
    heightLeft -= pdf.internal.pageSize.getHeight();

    while (heightLeft > -10) {
      position = heightLeft - pdfHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
      heightLeft -= pdf.internal.pageSize.getHeight();
    }

    pdf.save(filename);
  };

  return (
    <button onClick={handleDownload} className="px-4 py-2 bg-indigo-600 text-white rounded">
      Download Career Report (PDF)
    </button>
  );
}
