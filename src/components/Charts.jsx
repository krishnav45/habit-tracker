import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const COLORS = ["#7b61ff", "#ff9800", "#f4c430"];

function Charts({ habits, type }) {
  const total = habits.length;

  const reading = habits.filter(h => h.reading).length;
  const exercise = habits.filter(h => h.exercise).length;
  const meditation = habits.filter(h => h.meditation).length;

  const pieData = [
    { name: "Reading", value: total ? Math.round((reading / total) * 100) : 0 },
    { name: "Exercise", value: total ? Math.round((exercise / total) * 100) : 0 },
    { name: "Meditation", value: total ? Math.round((meditation / total) * 100) : 0 },
  ];

  const lastWeek = habits.slice(-7);

  const barData = [
    { name: "Reading", value: lastWeek.filter(h => h.reading).length },
    { name: "Exercise", value: lastWeek.filter(h => h.exercise).length },
    { name: "Meditation", value: lastWeek.filter(h => h.meditation).length },
  ];

if (type === "pie") {
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <PieChart width={180} height={180}>
        <Pie
          data={pieData}
          dataKey="value"
          cx="50%"
          cy="50%"
          outerRadius={60}
          label={total > 0}
        >
          {pieData.map((_, i) => (
            <Cell key={i} fill={COLORS[i]} />
          ))}
        </Pie>
      </PieChart>
    </div>
  );
}

  return (
    <BarChart width={320} height={160} data={barData} layout="vertical" margin={{
    left: 40,          // ⬅️ forces space for labels
    right: 20,
  }}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis type="number" ticks={[0, 1, 2, 3, 4]} domain={[0, 4]} />
      <YAxis type="category" dataKey="name" width={80}/>
      <Bar dataKey="value" fill="#7b61ff" />
    </BarChart>
  );
}

export default Charts;
