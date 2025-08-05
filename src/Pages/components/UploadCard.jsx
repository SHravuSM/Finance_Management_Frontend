import { useState, useRef } from 'react';

const UploadCard = ({ title, description, icon: Icon, onFileUpload, acceptedTypes = "*", multiple = false }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('idle'); // idle, uploading, success, error
  const [selectedFiles, setSelectedFiles] = useState([]);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    handleFiles(files);
  };

  const handleFiles = async (files) => {
    if (files.length === 0) return;

    setSelectedFiles(files);
    setUploadStatus('uploading');

    try {
      // Call the upload function passed as prop
      if (onFileUpload) {
        await onFileUpload(files);
        setUploadStatus('success');
      }
    } catch (error) {
      console.error('Upload failed:', error);
      setUploadStatus('error');
    }

    // Reset status after 3 seconds
    setTimeout(() => {
      setUploadStatus('idle');
      setSelectedFiles([]);
    }, 3000);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const getStatusColor = () => {
    switch (uploadStatus) {
      case 'uploading': return 'border-yellow-400 bg-yellow-50';
      case 'success': return 'border-green-400 bg-green-50';
      case 'error': return 'border-red-400 bg-red-50';
      default: return isDragOver ? 'border-blue-400 bg-blue-50' : 'border-gray-300 bg-white';
    }
  };

  const getStatusText = () => {
    switch (uploadStatus) {
      case 'uploading': return 'Uploading...';
      case 'success': return 'Upload successful!';
      case 'error': return 'Upload failed. Please try again.';
      default: return 'Click here or drag and drop files';
    }
  };

  return (
    <div 
      className={`rounded-lg p-8 shadow-sm border border-dashed transition-all duration-200 cursor-pointer ${getStatusColor()} hover:border-blue-400`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
    >
      <div className="text-center">
        <Icon className={`w-12 h-12 mx-auto mb-4 ${
          uploadStatus === 'uploading' ? 'text-yellow-500' :
          uploadStatus === 'success' ? 'text-green-500' :
          uploadStatus === 'error' ? 'text-red-500' :
          'text-blue-500'
        }`} />
        
        <h3 className="text-lg font-medium text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{description}</p>
        
        {selectedFiles.length > 0 && (
          <div className="mb-4">
            <p className="text-sm text-gray-700 mb-2">Selected files:</p>
            {selectedFiles.map((file, index) => (
              <p key={index} className="text-xs text-gray-600">{file.name}</p>
            ))}
          </div>
        )}
        
        <input 
          ref={fileInputRef}
          type="file" 
          className="hidden"
          onChange={handleFileSelect}
          accept={acceptedTypes}
          multiple={multiple}
        />
        
        <p className={`text-sm ${
          uploadStatus === 'uploading' ? 'text-yellow-600' :
          uploadStatus === 'success' ? 'text-green-600' :
          uploadStatus === 'error' ? 'text-red-600' :
          'text-blue-500'
        }`}>
          {getStatusText()}
        </p>

        {uploadStatus === 'uploading' && (
          <div className="mt-2">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full animate-pulse" style={{width: '60%'}}></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadCard;