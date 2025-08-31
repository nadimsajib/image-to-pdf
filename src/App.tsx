import React, { useState } from 'react';
import { FileImage, Sparkles } from 'lucide-react';
import ImageUploader from './components/ImageUploader';
import ImagePreview from './components/ImagePreview';
import ConversionSuccess from './components/ConversionSuccess';
import usePdfConverter from './hooks/usePdfConverter';

function App() {
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string>('');
  const [pdfName, setPdfName] = useState<string>('');
  const { isConverting, isComplete, convertImageToPdf, downloadPdf, reset } = usePdfConverter();

  const handleImageUpload = (file: File) => {
    setUploadedImage(file);
    const url = URL.createObjectURL(file);
    setImagePreviewUrl(url);
  };

  const handleRemoveImage = () => {
    setUploadedImage(null);
    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl);
      setImagePreviewUrl('');
    }
    reset();
    setPdfName('');
  };

  const handleConvertToPdf = async () => {
    if (uploadedImage) {
      try {
        await convertImageToPdf(uploadedImage);
      } catch (error) {
        console.error('Conversion failed:', error);
        alert('Failed to convert image to PDF. Please try again.');
      }
    }
  };

  const handleDownloadPdf = () => {
    if (uploadedImage) {
      downloadPdf(uploadedImage.name, pdfName);
    }
  };

  const handleStartOver = () => {
    handleRemoveImage();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileImage className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Image to PDF Converter</h1>
              <p className="text-gray-600">Convert your images to high-quality PDF documents</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">
                {uploadedImage ? 'Uploaded Image' : 'Upload Image'}
              </h2>
            </div>
            
            <ImageUploader
              onImageUpload={handleImageUpload}
              uploadedImage={uploadedImage}
              onRemoveImage={handleRemoveImage}
            />
          </div>

          {/* Preview/Conversion Section */}
          <div className="space-y-6">
            {isComplete ? (
              <>
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-green-600" />
                  <h2 className="text-xl font-semibold text-gray-900">Ready to Download</h2>
                </div>
                <ConversionSuccess
                  onDownload={handleDownloadPdf}
                  onStartOver={handleStartOver}
                  fileName={uploadedImage?.name || ''}
                  pdfName={pdfName}
                />
              </>
            ) : uploadedImage ? (
              <>
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                  <h2 className="text-xl font-semibold text-gray-900">Convert to PDF</h2>
                </div>
                <ImagePreview
                  imageUrl={imagePreviewUrl}
                  fileName={uploadedImage.name}
                  onConvertToPdf={handleConvertToPdf}
                  isConverting={isConverting}
                  pdfName={pdfName}
                  onPdfNameChange={setPdfName}
                />
              </>
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-gray-100 rounded-full">
                    <FileImage className="w-8 h-8 text-gray-400" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No Image Selected
                </h3>
                <p className="text-gray-500">
                  Upload an image to see the preview and conversion options
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Features */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-gray-100">
            <div className="flex items-center space-x-3 mb-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileImage className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Multiple Formats</h3>
            </div>
            <p className="text-gray-600 text-sm">
              Supports JPG, PNG, GIF, and WebP image formats for maximum compatibility
            </p>
          </div>
          
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-gray-100">
            <div className="flex items-center space-x-3 mb-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Sparkles className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900">High Quality</h3>
            </div>
            <p className="text-gray-600 text-sm">
              Maintains original image quality with optimized PDF compression
            </p>
          </div>
          
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-gray-100">
            <div className="flex items-center space-x-3 mb-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <FileImage className="w-5 h-5 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Instant Conversion</h3>
            </div>
            <p className="text-gray-600 text-sm">
              Fast, client-side conversion with no server uploads required
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;