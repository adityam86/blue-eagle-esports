import { useFormContext } from 'react-hook-form';

export default function Step3Address() {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold mb-6">Address Details</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">Complete Address *</label>
          <textarea
            {...register('address')}
            rows="3"
            className={`w-full border p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition ${errors.address ? 'border-red-500' : 'border-gray-200'}`}
            placeholder="House No, Street, Landmark"
          />
          {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
          <input
            {...register('city')}
            className={`w-full border p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition ${errors.city ? 'border-red-500' : 'border-gray-200'}`}
            placeholder="e.g., Mumbai"
          />
          {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">State *</label>
          <select
            {...register('state')}
            className={`w-full border p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition bg-white ${errors.state ? 'border-red-500' : 'border-gray-200'}`}
          >
            <option value="">Select State</option>
            <option value="Andhra Pradesh">Andhra Pradesh</option>
            <option value="Delhi">Delhi</option>
            <option value="Gujarat">Gujarat</option>
            <option value="Karnataka">Karnataka</option>
            <option value="Maharashtra">Maharashtra</option>
            <option value="Tamil Nadu">Tamil Nadu</option>
            <option value="Telangana">Telangana</option>
            <option value="Other">Other</option>
          </select>
          {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">PIN Code *</label>
          <input
            {...register('pinCode')}
            className={`w-full border p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition ${errors.pinCode ? 'border-red-500' : 'border-gray-200'}`}
            placeholder="e.g., 400001"
            maxLength={6}
          />
          {errors.pinCode && <p className="text-red-500 text-sm mt-1">{errors.pinCode.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
          <input
            {...register('country')}
            className="w-full border border-gray-200 p-4 rounded-xl bg-gray-50 text-gray-500 cursor-not-allowed"
            readOnly
          />
        </div>
      </div>
    </div>
  );
}
