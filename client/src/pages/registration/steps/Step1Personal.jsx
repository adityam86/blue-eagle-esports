import { useEffect } from 'react';
import { useFormContext } from 'react-hook-form';

export default function Step1Personal() {
  const { register, watch, setValue, formState: { errors } } = useFormContext();
  const dob = watch('dateOfBirth');

  // Auto calculate age
  useEffect(() => {
    if (dob) {
      const birthDate = new Date(dob);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      setValue('age', age > 0 ? age : 0, { shouldValidate: true });
    }
  }, [dob, setValue]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold mb-6">Personal Details</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
          <input
            {...register('fullName')}
            className={`w-full border p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition ${errors.fullName ? 'border-red-500' : 'border-gray-200'}`}
            placeholder="e.g., Rahul Kumar"
          />
          {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
          <input
            {...register('email')}
            type="email"
            className={`w-full border p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition ${errors.email ? 'border-red-500' : 'border-gray-200'}`}
            placeholder="e.g., rahul@example.com"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Number *</label>
          <input
            {...register('mobile')}
            className={`w-full border p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition ${errors.mobile ? 'border-red-500' : 'border-gray-200'}`}
            placeholder="10-digit mobile number"
            maxLength={10}
          />
          {errors.mobile && <p className="text-red-500 text-sm mt-1">{errors.mobile.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth *</label>
          <input
            {...register('dateOfBirth')}
            type="date"
            className={`w-full border p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition ${errors.dateOfBirth ? 'border-red-500' : 'border-gray-200'}`}
            max={new Date().toISOString().split('T')[0]}
          />
          {errors.dateOfBirth && <p className="text-red-500 text-sm mt-1">{errors.dateOfBirth.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Age (Auto-calculated)</label>
          <input
            {...register('age')}
            className="w-full border border-gray-200 bg-gray-50 p-4 rounded-xl text-gray-500 cursor-not-allowed"
            readOnly
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Gender *</label>
          <select
            {...register('gender')}
            className={`w-full border p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition bg-white ${errors.gender ? 'border-red-500' : 'border-gray-200'}`}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Blood Group</label>
          <select
            {...register('bloodGroup')}
            className="w-full border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition bg-white"
          >
            <option value="">Select Blood Group</option>
            {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => (
              <option key={bg} value={bg}>{bg}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
