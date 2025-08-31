import React from 'react';
import { Download, RotateCw, FileText } from 'lucide-react';

interface ImagePreviewProps {
  imageUrl: string;
  fileName: string;
  onConvertToPdf: () => void;
  isConverting: boolean;
  pdfName: string;
  onPdfNameChange: (name: string) => void;
}

export default function ImagePreview({ 
  imageUrl, 
  fileName, 
  onConvertToPdf, 
  isConverting, 
  pdfName, 
  onPdfNameChange 
}: ImagePreviewProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Image Preview</h3>
        <p className="text-sm text-gray-600">{fileName}</p>
      </div>
      
      <div className="p-6">
        <div className="relative bg-gray-50 rounded-lg overflow-hidden mb-6">
          <img
            src={imageUrl}
            alt="Preview"
            className="w-full h-auto max-h-96 object-contain"
          />
        </div>
        
        <div className="mb-6">
          <label htmlFor="pdf-name" className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
            <FileText className="w-4 h-4" />
            <span>PDF Name (Optional)</span>
          </label>
          <input
            id="pdf-name"
            type="text"
            value={pdfName}
            onChange={(e) => onPdfNameChange(e.target.value)}
            placeholder="Enter custom PDF name..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          />
          <p className="text-xs text-gray-500 mt-1">
            Leave empty to use the original image name
          </p>
        </div>
        
        <button
          onClick={onConvertToPdf}
          disabled={isConverting}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
        >
          {isConverting ? (
            <>
              <RotateCw className="w-5 h-5 animate-spin" />
              <span>Converting...</span>
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              <span>Convert to PDF</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}