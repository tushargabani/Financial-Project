import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

// data for now
const chartData = [
  { day: "Mon", current: 5000, previous: 3000 },
  { day: "Tue", current: 17000, previous: 8000 },
  { day: "Wed", current: 12000, previous: 17000 },
  { day: "Thu", current: 21000, previous: 13000 },
  { day: "Fri", current: 16000, previous: 20000 },
  { day: "Sat", current: 18000, previous: 7000 },
  { day: "Sun", current: 7000, previous: 22000 },
];

// custom tooltip
const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="bg-black text-white text-sm px-3 py-1 rounded-md shadow">
      ₹{payload[0].value.toLocaleString()}
    </div>
  );
};

function BalanceChart() {
  return (
    <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow">

      {/* header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-base font-semibold">Balance Trend</h3>
        <span className="text-xs text-gray-400">Last 7 days</span>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />

          <XAxis
            dataKey="day"
            tick={{ fontSize: 12 }}
            stroke="#9ca3af"
          />

          <YAxis
            tick={{ fontSize: 12 }}
            stroke="#9ca3af"
          />

          <Tooltip content={<CustomTooltip />} />

          <Line
            type="monotone"
            dataKey="current"
            stroke="#3b82f6"
            strokeWidth={3}
            dot={false}
          />

          <Line
            type="monotone"
            dataKey="previous"
            stroke="#ef4444"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>

      {/* legend */}
      <div className="flex gap-5 mt-4 text-sm text-gray-500 dark:text-gray-400">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
          Current
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
          Previous
        </div>
      </div>
    </div>
  );
}

export default BalanceChart;