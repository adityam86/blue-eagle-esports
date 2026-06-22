import { useFormContext } from 'react-hook-form';

export default function Step4Club() {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold mb-6">Club / Representation</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">Club/Academy Name</label>
          <input
            {...register('clubName')}
            className={`w-full border p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition ${errors.clubName ? 'border-red-500' : 'border-gray-200'}`}
            placeholder="e.g., Blue Eagle Sports Club"
          />
          {errors.clubName && <p className="text-red-500 text-sm mt-1">{errors.clubName.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">State Representation</label>
          <input
            {...register('stateRepresentation')}
            className={`w-full border p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition ${errors.stateRepresentation ? 'border-red-500' : 'border-gray-200'}`}
            placeholder="e.g., Maharashtra"
          />
          {errors.stateRepresentation && <p className="text-red-500 text-sm mt-1">{errors.stateRepresentation.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">District</label>
          <input
            {...register('district')}
            className={`w-full border p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition ${errors.district ? 'border-red-500' : 'border-gray-200'}`}
            placeholder="e.g., Mumbai Suburban"
          />
          {errors.district && <p className="text-red-500 text-sm mt-1">{errors.district.message}</p>}
        </div>
      </div>
    </div>
  );
}
