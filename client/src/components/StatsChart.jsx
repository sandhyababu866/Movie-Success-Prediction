import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

function StatsChart({ data }) {
  const chartData = [
    { name: "Hit", value: data.filter((d) => d.result === "Hit").length },
    { name: "Flop", value: data.filter((d) => d.result === "Flop").length },
  ];

  const COLORS = ["#00C49F", "#FF8042"];

  return (
    <PieChart width={300} height={300}>
      <Pie
        data={chartData}
        cx="50%"
        cy="50%"
        outerRadius={100}
        dataKey="value"
        label
      >
        {chartData.map((entry, index) => (
          <Cell key={index} fill={COLORS[index]} />
        ))}
      </Pie>
      <Tooltip />
      <Legend />
    </PieChart>
  );
}

export default StatsChart;