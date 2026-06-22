import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';
import { UploadCloud, X, CheckCircle, Loader2 } from 'lucide-react';

export default function DragDropUpload({ documentType, label, onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [error, setError] = useState('');

  const onDrop = useCallback(async (acceptedFiles) => {
    const selectedFile = acceptedFiles[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    setError('');
    setUploading(true);

    const formData = new FormData();
    formData.append('document', selectedFile);
    formData.append('documentType', documentType);

    try {
      const res = await axios.post('/api/registration/upload-document', formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      setUploaded(true);
      if (onUploadSuccess) onUploadSuccess(documentType, res.data.document);
    } catch (err) {
      console.error(err);
      setError('Upload failed. Please try again.');
      setFile(null);
    } finally {
      setUploading(false);
    }
  }, [documentType, onUploadSuccess]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpeg', '.jpg'],
      'image/png': ['.png'],
      'application/pdf': ['.pdf']
    },
    maxSize: 5 * 1024 * 1024, // 5MB
    multiple: false
  });

  const removeFile = (e) => {
    e.stopPropagation();
    setFile(null);
    setUploaded(false);
    setError('');
  };

  return (
    <div className="flex flex-col space-y-2">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      
      {!uploaded && !uploading && (
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all duration-200 
            ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'}`}
        >
          <input {...getInputProps()} />
          <UploadCloud className="mx-auto h-10 w-10 text-gray-400 mb-3" />
          <p className="text-sm text-gray-600">
            {isDragActive ? 'Drop file here...' : 'Drag & drop a file here, or click to select'}
          </p>
          <p className="text-xs text-gray-400 mt-2">Supports JPG, PNG, PDF (Max 5MB)</p>
        </div>
      )}

      {uploading && (
        <div className="border-2 border-gray-200 rounded-2xl p-6 flex flex-col items-center justify-center bg-gray-50">
          <Loader2 className="h-8 w-8 text-blue-500 animate-spin mb-2" />
          <p className="text-sm text-gray-600">Uploading...</p>
        </div>
      )}

      {uploaded && file && (
        <div className="border-2 border-green-200 bg-green-50 rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center space-x-3 overflow-hidden">
            <CheckCircle className="h-8 w-8 text-green-500 shrink-0" />
            <div className="truncate">
              <p className="text-sm font-medium text-gray-800 truncate">{file.name}</p>
              <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
          </div>
          <button
            type="button"
            onClick={removeFile}
            className="p-2 text-gray-400 hover:text-red-500 transition-colors"
            title="Remove file"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      )}

      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}
