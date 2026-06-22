import { useFormContext } from 'react-hook-form';
import { IndianRupee, ShieldCheck } from 'lucide-react';
// import RazorpayCheckout from '../../../components/RazorpayCheckout';

export default function Step8Payment() {
  const { watch } = useFormContext();
  const formData = watch();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold mb-6">Payment & Review</h2>

      <div className="bg-white border rounded-2xl p-6 shadow-sm mb-6">
        <h3 className="text-lg font-medium border-b pb-4 mb-4">Registration Summary</h3>
        <div className="grid grid-cols-2 gap-y-4 text-sm">
          <div className="text-gray-500">Athlete Name</div>
          <div className="font-medium">{formData.fullName || 'N/A'}</div>
          
          <div className="text-gray-500">Age Group</div>
          <div className="font-medium">{formData.ageGroup || 'N/A'}</div>

          <div className="text-gray-500">Events Selected</div>
          <div className="font-medium">{formData.events?.join(', ') || 'N/A'}</div>

          <div className="text-gray-500">Mobile</div>
          <div className="font-medium">{formData.mobile || 'N/A'}</div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 flex flex-col items-center justify-center space-y-3">
        <ShieldCheck className="h-10 w-10 text-green-600" />
        <h3 className="text-xl font-bold text-green-800">Registration Fee</h3>
        <div className="flex items-center text-4xl font-bold text-gray-900">
          <IndianRupee className="h-8 w-8" />
          <span>500</span>
        </div>
        <p className="text-green-700 text-sm mt-2 text-center">
          Complete your payment securely to submit the registration.
        </p>
      </div>

      {/* 
        For now, this just acts as a placeholder for the payment gateway.
        The actual submission will be handled by the "Submit Registration" 
        button in the parent RegistrationForm.jsx.
      */}
      <div className="text-center text-sm text-gray-500 mt-6">
        Click "Submit Registration" below to securely process your payment and complete enrollment.
      </div>
    </div>
  );
}
