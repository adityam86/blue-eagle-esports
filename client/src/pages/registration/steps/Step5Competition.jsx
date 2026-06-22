import { useState, useEffect } from 'react';
import { useFormContext } from 'react-hook-form';
import axios from 'axios';

export default function Step5Competition() {
  const { register, watch, formState: { errors } } = useFormContext();
  const [competitions, setCompetitions] = useState([]);
  const age = watch('age');

  useEffect(() => {
    // Fetch all available competitions
    const fetchCompetitions = async () => {
      try {
        const res = await axios.get('/api/competitions'); // Assuming this route gets public/active competitions
        // Simple age filtering mock based on age (e.g. Under 15, Under 18, Senior)
        let filtered = res.data;
        if (age !== undefined) {
          filtered = res.data.filter(comp => {
            // Very basic matching based on ageGroup string
            if (comp.ageGroup === 'Under 15' && age > 15) return false;
            if (comp.ageGroup === 'Under 18' && age > 18) return false;
            return true;
          });
        }
        setCompetitions(filtered);
      } catch (err) {
        console.error('Failed to fetch competitions', err);
      }
    };
    fetchCompetitions();
  }, [age]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold mb-6">Competition Details</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Age Group</label>
          <select
            {...register('ageGroup')}
            className={`w-full border p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition bg-white ${errors.ageGroup ? 'border-red-500' : 'border-gray-200'}`}
          >
            <option value="">Select Age Group</option>
            <option value="Under 15">Under 15</option>
            <option value="Under 18">Under 18</option>
            <option value="Under 21">Under 21</option>
            <option value="Senior">Senior</option>
          </select>
          {errors.ageGroup && <p className="text-red-500 text-sm mt-1">{errors.ageGroup.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
          <select
            {...register('category')}
            className={`w-full border p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition bg-white ${errors.category ? 'border-red-500' : 'border-gray-200'}`}
          >
            <option value="">Select Category</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
          {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">Events (Hold Ctrl/Cmd to select multiple)</label>
          <select
            {...register('events')}
            multiple
            className="w-full border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition bg-white min-h-[120px]"
          >
            <option value="100m Sprint">100m Sprint</option>
            <option value="200m Sprint">200m Sprint</option>
            <option value="Long Jump">Long Jump</option>
            <option value="High Jump">High Jump</option>
            <option value="Shot Put">Shot Put</option>
            <option value="Javelin Throw">Javelin Throw</option>
          </select>
        </div>
      </div>
      
      {/* Visual aid for available competitions */}
      <div className="mt-8">
        <h3 className="text-lg font-medium text-gray-700 mb-4">Recommended Competitions for Your Age ({age || 'N/A'})</h3>
        {competitions.length > 0 ? (
          <ul className="space-y-2">
            {competitions.map(comp => (
              <li key={comp._id} className="bg-blue-50 border border-blue-100 p-3 rounded-lg text-sm text-blue-800">
                {comp.name} - {comp.ageGroup}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-500 italic">No specific competitions available for your age group right now.</p>
        )}
      </div>
    </div>
  );
}
