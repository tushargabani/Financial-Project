import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

// basic sample data
const chartData = [
  { label: "Jan", amount: 4000 },
  { label: "Feb", amount: 3000 },
  { label: "Mar", amount: 5000 },
  { label: "Apr", amount: 7000 },
];

function Chart() {
  return (
    <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow mt-6">
      
      <h3 className="text-sm font-semibold mb-4">
        Balance Trend
      </h3>

      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={chartData}>
          
          <CartesianGrid strokeDasharray="3 3" vertical={false} />

          <XAxis
            dataKey="label"
            tick={{ fontSize: 12 }}
          />

          <YAxis
            tick={{ fontSize: 12 }}
          />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="amount"
            stroke="#3b82f6"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Chart;