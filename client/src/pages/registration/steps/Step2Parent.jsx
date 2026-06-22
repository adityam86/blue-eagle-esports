import { useFormContext } from 'react-hook-form';

export default function Step2Parent() {
  const { register, watch, formState: { errors } } = useFormContext();
  const age = watch('age');
  const isMinor = age !== undefined && age < 18;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Parent/Guardian Details</h2>
        {isMinor && (
          <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
            Mandatory (Athlete is under 18)
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Father's Name {isMinor ? '*' : ''}</label>
          <input
            {...register('fatherName')}
            className={`w-full border p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition ${errors.fatherName ? 'border-red-500' : 'border-gray-200'}`}
            placeholder="e.g., Rajesh Kumar"
          />
          {errors.fatherName && <p className="text-red-500 text-sm mt-1">{errors.fatherName.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Mother's Name {isMinor ? '*' : ''}</label>
          <input
            {...register('motherName')}
            className={`w-full border p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition ${errors.motherName ? 'border-red-500' : 'border-gray-200'}`}
            placeholder="e.g., Sunita Devi"
          />
          {errors.motherName && <p className="text-red-500 text-sm mt-1">{errors.motherName.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Guardian's Name</label>
          <input
            {...register('guardianName')}
            className="w-full border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition"
            placeholder="Local guardian (if applicable)"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Parent/Guardian Mobile {isMinor ? '*' : ''}</label>
          <input
            {...register('parentMobile')}
            className={`w-full border p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition ${errors.parentMobile ? 'border-red-500' : 'border-gray-200'}`}
            placeholder="10-digit mobile number"
            maxLength={10}
          />
          {errors.parentMobile && <p className="text-red-500 text-sm mt-1">{errors.parentMobile.message}</p>}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">Parent/Guardian Email {isMinor ? '*' : ''}</label>
          <input
            {...register('parentEmail')}
            type="email"
            className={`w-full border p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition ${errors.parentEmail ? 'border-red-500' : 'border-gray-200'}`}
            placeholder="e.g., parent@example.com"
          />
          {errors.parentEmail && <p className="text-red-500 text-sm mt-1">{errors.parentEmail.message}</p>}
        </div>
      </div>
    </div>
  );
}
