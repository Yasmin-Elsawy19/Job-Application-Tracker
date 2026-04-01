export default function WeeklyApplications({ applications }) {

  const recent = applications.slice(-5).reverse();

  return (
    <div className="bg-white shadow rounded p-4 sm:p-6">
      
      <h2 className="text-lg sm:text-xl font-bold mb-4">
        Weekly Applications
      </h2>

      <div className="space-y-3">
        {recent.length === 0 ? (
          <p className="text-gray-500 text-sm">No applications yet</p>
        ) : (
          recent.map((item, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border p-3 rounded-lg hover:bg-gray-50 transition"
            >
           
              <div>
                <p className="font-semibold text-sm sm:text-base wrap-break-word">
                  {item.company}
                </p>
                <p className="text-gray-500 text-xs sm:text-sm">
                  {item.position}
                </p>
              </div>

              <span
                className={`px-2 py-1 rounded text-white text-xs w-fit
                  ${
                    item.status === "Pending"
                      ? "bg-orange-400"
                      : item.status === "Interview"
                      ? "bg-blue-500"
                      : item.status === "Accepted"
                      ? "bg-green-500"
                      : "bg-red-500"
                  }`}
              >
                {item.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}