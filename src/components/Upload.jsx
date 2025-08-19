
import { useState, useRef } from 'react';

const UploadCard = ({ 
  title, 
  description, 
  icon: Icon, 
  onFileUpload, 
  acceptedTypes = "*", 
  multiple = false,
  onClick 
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('idle'); // idle, uploading, success, error
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadResults, setUploadResults] = useState(null);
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

    // Validate file types
    const supportedTypes = acceptedTypes.split(',').map(type => type.trim());
    const invalidFiles = files.filter(file => {
      const fileExt = '.' + file.name.split('.').pop().toLowerCase();
      return !supportedTypes.includes(fileExt) && acceptedTypes !== '*';
    });

    if (invalidFiles.length > 0) {
      alert(`Unsupported file types: ${invalidFiles.map(f => f.name).join(', ')}`);
      return;
    }

    setSelectedFiles(files);
    setUploadStatus('uploading');
    setUploadProgress(0);

    try {
      // Simulate progress for better UX
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => Math.min(prev + 10, 90));
      }, 100);

      // Call the upload function passed as prop
      if (onFileUpload) {
        const result = await onFileUpload(files);
        setUploadResults(result);
        setUploadProgress(100);
        setUploadStatus('success');
        
        clearInterval(progressInterval);
        
        // Show results briefly
        console.log('Upload completed:', result);
      }
    } catch (error) {
      console.error('Upload failed:', error);
      setUploadStatus('error');
      setUploadProgress(0);
    }

    // Reset status after showing results
    setTimeout(() => {
      setUploadStatus('idle');
      setSelectedFiles([]);
      setUploadProgress(0);
      setUploadResults(null);
      // Clear the file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }, 5000);
  };

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      fileInputRef.current?.click();
    }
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
      case 'uploading': return `Uploading ${selectedFiles.length} file(s)...`;
      case 'success': return `Successfully processed ${selectedFiles.length} file(s)!`;
      case 'error': return 'Upload failed. Please try again.';
      default: return onClick ? 'Click to view' : 'Click here or drag and drop files';
    }
  };

  return (
    <div 
      className={`rounded-lg p-8 shadow-sm border border-dashed transition-all duration-200 cursor-pointer ${getStatusColor()} hover:border-blue-400`}
      onDragOver={!onClick ? handleDragOver : undefined}
      onDragLeave={!onClick ? handleDragLeave : undefined}
      onDrop={!onClick ? handleDrop : undefined}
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
        
        {selectedFiles.length > 0 && uploadStatus !== 'idle' && (
          <div className="mb-4">
            <p className="text-sm text-gray-700 mb-2">Processing files:</p>
            <div className="max-h-20 overflow-y-auto">
              {selectedFiles.map((file, index) => (
                <p key={index} className="text-xs text-gray-600 truncate">
                  {file.name} ({(file.size / 1024).toFixed(1)} KB)
                </p>
              ))}
            </div>
          </div>
        )}

        {uploadResults && uploadStatus === 'success' && (
          <div className="mb-4 text-xs text-left bg-white rounded p-3 border">
            <p className="font-medium text-green-700 mb-2">Processing Results:</p>
            <p>Total: {uploadResults.total_files}</p>
            <p>Successful: {uploadResults.successful}</p>
            <p>Failed: {uploadResults.failed}</p>
            {uploadResults.document_types_found && (
              <p>Types: {uploadResults.document_types_found.join(', ')}</p>
            )}
          </div>
        )}
        
        {!onClick && (
          <input 
            ref={fileInputRef}
            type="file" 
            className="hidden"
            onChange={handleFileSelect}
            accept={acceptedTypes}
            multiple={multiple}
          />
        )}
        
        <p className={`text-sm ${
          uploadStatus === 'uploading' ? 'text-yellow-600' :
          uploadStatus === 'success' ? 'text-green-600' :
          uploadStatus === 'error' ? 'text-red-600' :
          'text-blue-500'
        }`}>
          {getStatusText()}
        </p>

        {uploadStatus === 'uploading' && (
          <div className="mt-3">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all duration-300" 
                style={{width: `${uploadProgress}%`}}
              ></div>
            </div>
            <p className="text-xs text-gray-500 mt-1">{uploadProgress}% complete</p>
          </div>
        )}

        {acceptedTypes !== '*' && !onClick && (
          <p className="text-xs text-gray-400 mt-2">
            Supported: {acceptedTypes}
          </p>
        )}
      </div>
    </div>
  );
};

export default UploadCard;