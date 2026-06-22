import { useFormContext } from 'react-hook-form';

export default function Step7Declaration() {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold mb-6">Declaration & Consent</h2>

      <div className="bg-blue-50 border border-blue-200 p-6 rounded-xl text-sm text-blue-900 leading-relaxed mb-6">
        <p className="mb-4">
          I hereby declare that all the information provided by me in this application is true and correct to the best of my knowledge and belief. 
          I understand that in the event of any information being found false or incorrect, my registration is liable to be cancelled.
        </p>
        <p>
          I agree to abide by the rules and regulations of the Blue Eagle Sports Club and maintain discipline during all events and activities.
          I also consent to participate at my own risk and hold the club harmless against any injuries or damages.
        </p>
      </div>

      <div className="flex items-start space-x-3 mb-6">
        <div className="flex items-center h-5">
          <input
            {...register('agreeTerms')}
            id="agreeTerms"
            type="checkbox"
            className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
          />
        </div>
        <div className="text-sm">
          <label htmlFor="agreeTerms" className="font-medium text-gray-700">I agree to the terms and conditions *</label>
          {errors.agreeTerms && <p className="text-red-500 text-xs mt-1">{errors.agreeTerms.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Digital Signature (Type your full name) *</label>
        <input
          {...register('digitalSignature')}
          className={`w-full md:w-1/2 border p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition font-handwriting text-lg ${errors.digitalSignature ? 'border-red-500' : 'border-gray-200'}`}
          placeholder="Signature"
        />
        {errors.digitalSignature && <p className="text-red-500 text-sm mt-1">{errors.digitalSignature.message}</p>}
      </div>
    </div>
  );
}
