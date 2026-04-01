import { useState } from "react";

export default function ApplicationsTable({ applications, onDelete, onAdd }) {
  const [form, setForm] = useState({
    company: "",
    position: "",
    status: "Pending",
    date: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.company || !form.position || !form.date) return;
    onAdd(form);
    setForm({ company: "", position: "", status: "Pending", date: "" });
  };

  return (
    <div className="bg-white shadow rounded p-4 sm:p-6">
      
      <h2 className="text-lg sm:text-xl font-bold mb-4">
        Job Applications
      </h2>

      {/* ✅ FORM */}
      <form
        onSubmit={handleSubmit}
        className="mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        <input
          className="border p-2 rounded-lg text-sm focus:ring-2 focus:ring-blue-400"
          placeholder="Company"
          value={form.company}
          onChange={(e) =>
            setForm({ ...form, company: e.target.value })
          }
        />

        <input
          className="border p-2 rounded-lg text-sm focus:ring-2 focus:ring-blue-400"
          placeholder="Position"
          value={form.position}
          onChange={(e) =>
            setForm({ ...form, position: e.target.value })
          }
        />

        <select
          className="border p-2 rounded-lg text-sm focus:ring-2 focus:ring-blue-400"
          value={form.status}
          onChange={(e) =>
            setForm({ ...form, status: e.target.value })
          }
        >
          <option>Pending</option>
          <option>Interview</option>
          <option>Rejected</option>
          <option>Accepted</option>
        </select>

        <input
          type="date"
          className="border p-2 rounded-lg text-sm focus:ring-2 focus:ring-blue-400"
          value={form.date}
          onChange={(e) =>
            setForm({ ...form, date: e.target.value })
          }
        />

        {/* زرار */}
        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded-lg col-span-1 sm:col-span-2 lg:col-span-4 hover:bg-blue-700 transition"
        >
          Add Application
        </button>
      </form>

      {/* ✅ TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-sm sm:text-base">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3">Company</th>
              <th className="p-3">Position</th>
              <th className="p-3">Status</th>
              <th className="p-3">Date Applied</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((app, i) => (
              <tr
                key={i}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="p-3 break-words">{app.company}</td>
                <td className="p-3 break-words">{app.position}</td>

                {/* 🔥 Status Badge */}
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-white text-xs
                      ${
                        app.status === "Pending"
                          ? "bg-orange-400"
                          : app.status === "Interview"
                          ? "bg-blue-500"
                          : app.status === "Accepted"
                          ? "bg-green-500"
                          : "bg-red-500"
                      }`}
                  >
                    {app.status}
                  </span>
                </td>

                <td className="p-3">{app.date}</td>

                <td className="p-3">
                  <button
                    onClick={() => onDelete(i)}
                    className="text-red-500 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}