import { useMemo } from "react";
import { CheckCircle2, Clock, ListTodo, AlertCircle } from "lucide-react";
import StatCard from "@/components/StatCard/StatCard";
import { DougnutChart, LineChart } from "@/components/common/Charts";

export default function Dashboard() {
  const stats = useMemo(() => {
    return [
      {
        label: "Total Tasks",
        value: 0,
        icon: <ListTodo className="text-indigo-400" />,
        trend: "0% from last week",
      },
      {
        label: "Completed",
        value: 0,
        icon: <CheckCircle2 className="text-emerald-400" />,
        trend: "0% success rate",
      },
      {
        label: "Pending",
        value: 0,
        icon: <Clock className="text-amber-400" />,
        trend: "0 tasks due today",
      },
      {
        label: "Urgent",
        value: 0,
        icon: <AlertCircle className="text-rose-400" />,
        trend: "Requires attention",
      },
    ];
  }, []);

  const doughnutData = {
    labels: ["Completed", "Pending"],
    datasets: [
      {
        data: [stats[1].value, stats[2].value],
        backgroundColor: ["#10b981", "#6366f1"],
        borderColor: ["#065f46", "#3730a3"],
        borderWidth: 1,
      },
    ],
  };

  const lineData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        fill: true,
        label: "Tasks Completed",
        data: [0, 0, 0, 0, 0, 0, 0],
        borderColor: "#06b6d4",
        backgroundColor: "rgba(6, 182, 212, 0.1)",
        tension: 0.4,
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { display: false },
      x: {
        grid: { display: false },
        ticks: { color: "#94a3b8" },
      },
    },
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-slate-400">
          Overview of your productivity and tasks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <StatCard
            key={stat.label}
            title={stat.label}
            value={stat.value}
            icon={stat.icon}
            trend={stat.trend}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-6">Task Distribution</h2>
          <div className="h-64 flex justify-center">
            <DougnutChart
              data={doughnutData}
              options={{ maintainAspectRatio: false }}
            />
          </div>
        </div>
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-6">Weekly Activity</h2>
          <div className="h-64">
            <LineChart data={lineData} options={lineOptions} />
          </div>
        </div>
      </div>
    </div>
  );
}
