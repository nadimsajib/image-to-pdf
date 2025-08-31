import React from 'react';
import { CheckCircle, Download, RotateCcw } from 'lucide-react';

interface ConversionSuccessProps {
  onDownload: () => void;
  onStartOver: () => void;
  fileName: string;
  pdfName: string;
}

export default function ConversionSuccess({ onDownload, onStartOver, fileName, pdfName }: ConversionSuccessProps) {
  const displayName = pdfName.trim() || fileName.split('.')[0];
  
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 text-center">
      <div className="flex justify-center mb-4">
        <div className="p-3 bg-green-100 rounded-full">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
      </div>
      
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        Conversion Complete!
      </h3>
      
      <p className="text-gray-600 mb-6">
        Your image has been successfully converted to <strong>{displayName}.pdf</strong>
      </p>
      
      <div className="space-y-3">
        <button
          onClick={onDownload}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
        >
          <Download className="w-5 h-5" />
          <span>Download PDF</span>
        </button>
        
        <button
          onClick={onStartOver}
          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Convert Another Image</span>
        </button>
      </div>
    </div>
  );
}