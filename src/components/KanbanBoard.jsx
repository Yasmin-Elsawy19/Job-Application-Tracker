export default function KanbanBoard({ applications }) {

  // تقسيم الداتا
  const pending = applications.filter(a => a.status === "Pending");
  const interview = applications.filter(a => a.status === "Interview");
  const accepted = applications.filter(a => a.status === "Accepted");
  const rejected = applications.filter(a => a.status === "Rejected");

  const columns = [
    { title: "Pending", items: pending, color: "bg-orange-400" },
    { title: "Interview", items: interview, color: "bg-blue-500" },
    { title: "Accepted", items: accepted, color: "bg-green-500" },
    { title: "Rejected", items: rejected, color: "bg-red-500" },
  ];

  return (
    <div className="bg-white shadow rounded p-4 sm:p-6">
      
      <h2 className="text-lg sm:text-xl font-bold mb-4">
        Application Kanban Board
      </h2>

      {/* 🔥 مهم: بدل grid → flex + scroll */}
      <div className="flex gap-4 overflow-x-auto pb-2">
        
        {columns.map((col, i) => (
          <div
            key={i}
            className=" `min-w-[250px]` bg-gray-100 rounded-lg p-3 shrink-0"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-sm sm:text-base">
                {col.title}
              </h3>
              <span className={`w-3 h-3 rounded-full ${col.color}`}></span>
            </div>

            {/* Cards */}
            <div className="space-y-2">
              {col.items.length === 0 ? (
                <p className="text-xs text-gray-400">No items</p>
              ) : (
                col.items.map((item, index) => (
                  <div
                    key={index}
                    className="p-3 bg-white rounded shadow-sm hover:shadow-md transition text-sm wrap-break-word"
                  >
                    <p className="font-semibold">{item.company}</p>
                    <p className="text-gray-500 text-xs">
                      {item.position}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}