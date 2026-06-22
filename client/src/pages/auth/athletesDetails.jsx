import { useParams } from "react-router-dom";
import athletes from "../data/athletes";
import competitions from "../data/competitions";

const AthleteDetails = () => {
  const { id } = useParams();

  // Get athlete
  const athlete = athletes.find(
    (a) => a.id === parseInt(id)
  );

  // Get participation history
  const history = competitions.filter(
    (c) => c.athleteId === parseInt(id)
  );

  if (!athlete) {
    return (
      <div className="p-6 text-center text-red-500">
        Athlete not found
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      
      {/* Profile Card */}
      <div className="bg-white shadow-lg rounded-2xl p-6 border">
        <h1 className="text-3xl font-bold text-blue-700">
          {athlete.name}
        </h1>

        <div className="mt-4 grid grid-cols-2 gap-4 text-gray-700">
          <p><strong>Age:</strong> {athlete.age}</p>
          <p><strong>Sport:</strong> {athlete.sport}</p>
          <p><strong>Level:</strong> {athlete.level}</p>
        </div>
      </div>

      {/* Participation History */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold text-blue-700 mb-4">
          Participation History
        </h2>

        {history.length === 0 ? (
          <p className="text-gray-500">
            No participation history available.
          </p>
        ) : (
          <div className="space-y-4">
            {history.map((item) => (
              <div
                key={item.id}
                className="bg-white border rounded-xl p-5 shadow hover:shadow-md transition"
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-lg text-gray-800">
                    {item.name}
                  </h3>
                  <span className="text-sm text-gray-500">
                    {item.date}
                  </span>
                </div>

                <p className="text-gray-600 mt-2">
                  Category: {item.category}
                </p>

                {/* Result Badge */}
                <span
                  className={`inline-block mt-3 px-3 py-1 text-sm rounded-full ${
                    item.result === "Gold"
                      ? "bg-yellow-100 text-yellow-700"
                      : item.result === "Silver"
                      ? "bg-gray-200 text-gray-700"
                      : item.result === "Bronze"
                      ? "bg-orange-100 text-orange-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {item.result}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

export default AthleteDetails;
