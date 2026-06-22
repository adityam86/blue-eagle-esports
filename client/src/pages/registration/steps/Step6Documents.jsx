import { useFormContext } from 'react-hook-form';
import DragDropUpload from '../../../components/forms/DragDropUpload';

export default function Step6Documents() {
  const { watch } = useFormContext();
  const age = watch('age');
  const isMinor = age !== undefined && age < 18;

  // Track successfully uploaded documents so we can validate
  // Alternatively, the backend keeps track of it.
  
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold mb-2">Upload Documents</h2>
        <p className="text-gray-600 mb-6">Please upload clear copies of the following documents. Max size: 5MB per file.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <DragDropUpload 
          documentType="passportPhoto" 
          label="Passport Size Photo *" 
        />
        <DragDropUpload 
          documentType="aadhaar" 
          label="Aadhaar Card *" 
        />
        <DragDropUpload 
          documentType="birthCertificate" 
          label="Birth Certificate *" 
        />
        <DragDropUpload 
          documentType="bonafide" 
          label="Bonafide Certificate (School/College) *" 
        />
        <DragDropUpload 
          documentType="nocClub" 
          label="NOC from Club" 
        />
        <DragDropUpload 
          documentType="insurance" 
          label="Sports Insurance Document" 
        />
        <DragDropUpload 
          documentType="medical" 
          label="Medical Fitness Certificate" 
        />
        
        {isMinor && (
          <DragDropUpload 
            documentType="parentConsent" 
            label="Parent Consent Form (Minor) *" 
          />
        )}
      </div>
    </div>
  );
}
