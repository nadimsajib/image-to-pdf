import { useState } from 'react';
import jsPDF from 'jspdf';

export default function usePdfConverter() {
  const [isConverting, setIsConverting] = useState(false);
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  const [isComplete, setIsComplete] = useState(false);

  const convertImageToPdf = async (imageFile: File): Promise<void> => {
    return new Promise((resolve, reject) => {
      setIsConverting(true);
      
      const img = new Image();
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      img.onload = () => {
        try {
          // Calculate dimensions to fit the image properly in PDF
          const maxWidth = 595.28; // A4 width in points
          const maxHeight = 841.89; // A4 height in points
          const margin = 40; // 40 points margin
          
          const availableWidth = maxWidth - (margin * 2);
          const availableHeight = maxHeight - (margin * 2);
          
          let width = img.width;
          let height = img.height;
          
          // Scale to fit within available area
          const scaleWidth = availableWidth / width;
          const scaleHeight = availableHeight / height;
          const scale = Math.min(scaleWidth, scaleHeight, 1);
          
          width *= scale;
          height *= scale;
          
          // Use device pixel ratio for higher resolution rendering
          const devicePixelRatio = window.devicePixelRatio || 1;
          const scaleFactor = Math.max(devicePixelRatio, 2); // Minimum 2x for crisp images
          
          // Set canvas dimensions with high DPI scaling
          canvas.width = width * scaleFactor;
          canvas.height = height * scaleFactor;
          
          // Scale the canvas back down using CSS
          canvas.style.width = width + 'px';
          canvas.style.height = height + 'px';
          
          // Scale the drawing context so everything draws at higher resolution
          ctx?.scale(scaleFactor, scaleFactor);
          
          // Enable image smoothing for better quality
          if (ctx) {
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
          }
          
          // Draw image on canvas
          ctx?.drawImage(img, 0, 0, width, height);
          
          // Convert canvas to data URL with maximum quality
          const imgData = canvas.toDataURL('image/png'); // Use PNG for lossless quality
          
          // Create PDF
          const pdf = new jsPDF({
            orientation: width > height ? 'landscape' : 'portrait',
            unit: 'pt',
            format: 'a4'
          });
          
          // Center the image
          const x = (pdf.internal.pageSize.getWidth() - width) / 2;
          const y = (pdf.internal.pageSize.getHeight() - height) / 2;
          
          // Add image with PNG format for better quality
          pdf.addImage(imgData, 'PNG', x, y, width, height);
          
          // Generate blob
          const pdfOutput = pdf.output('blob');
          setPdfBlob(pdfOutput);
          setIsComplete(true);
          setIsConverting(false);
          resolve();
        } catch (error) {
          setIsConverting(false);
          reject(error);
        }
      };
      
      img.onerror = () => {
        setIsConverting(false);
        reject(new Error('Failed to load image'));
      };
      
      // Set crossOrigin to handle CORS issues with external images
      img.crossOrigin = 'anonymous';
      img.src = URL.createObjectURL(imageFile);
    });
  };

  const downloadPdf = (originalFileName: string, customName?: string) => {
    if (pdfBlob) {
      const url = URL.createObjectURL(pdfBlob);
      const a = document.createElement('a');
      a.href = url;
      const fileName = customName?.trim() || originalFileName.split('.')[0];
      a.download = `${fileName}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const reset = () => {
    setIsConverting(false);
    setPdfBlob(null);
    setIsComplete(false);
  };

  return {
    isConverting,
    isComplete,
    convertImageToPdf,
    downloadPdf,
    reset
  };
}