import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

export default function Dashboard({ applications }) {
  const total = applications.length;
  const interview = applications.filter(a => a.status === "Interview").length;
  const pending = applications.filter(a => a.status === "Pending").length;
  const rejected = applications.filter(a => a.status === "Rejected").length;

  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Applications",
        data: [3, 5, 10, 12, 8, total],
        borderColor: "#2563eb",
        backgroundColor: "#93c5fd",
        tension: 0.3,
        fill: true, //   
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true } },
  };

  return (
    <div className="bg-white shadow rounded p-4 sm:p-6">
      
      <h2 className="text-lg sm:text-xl font-bold mb-4">
        Summary
      </h2>

     
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-blue-500 text-white rounded shadow text-sm sm:text-base">
          Total Applications: {total}
        </div>

        <div className="p-4 bg-blue-300 text-white rounded shadow text-sm sm:text-base">
          Interview Scheduled: {interview}
        </div>

        <div className="p-4 bg-orange-400 text-white rounded shadow text-sm sm:text-base">
          Pending: {pending}
        </div>

        <div className="p-4 bg-red-500 text-white rounded shadow text-sm sm:text-base">
          Rejected: {rejected}
        </div>
      </div>

   
      <h3 className="font-semibold mb-2 text-sm sm:text-base">
        Applications Overview
      </h3>

      <div className="w-full h-52 sm:h-64 md:h-72">
        <Line data={data} options={options} />
      </div>

     
      <h3 className="font-semibold mt-6 text-sm sm:text-base">
        Recent Applications
      </h3>

      <ul className="list-disc pl-4 sm:pl-6 text-sm sm:text-base wrap-words">
        {applications.slice(-3).map((app, i) => (
          <li key={i} className="mb-1">
            {app.company} - {app.position} ({app.status})
          </li>
        ))}
      </ul>
    </div>
  );
}