import { useState } from "react";

function StatsCard({ title, type, transactions }) {
  const [range, setRange] = useState("7");

  // filter data based on selected range
  const now = new Date();

  const filteredData = transactions.filter((item) => {
    const daysDiff =
      (now - new Date(item.date)) / (1000 * 60 * 60 * 24);

    return daysDiff <= Number(range);
  });

  // calculate totals
  const totalIncome = filteredData
    .filter((item) => item.type === "income")
    .reduce((acc, item) => acc + item.amount, 0);

  const totalExpense = filteredData
    .filter((item) => item.type === "expense")
    .reduce((acc, item) => acc + item.amount, 0);

  const totalBalance = totalIncome - totalExpense;

  let displayValue = 0;

  if (type === "balance") {
    displayValue = totalBalance;
  } else if (type === "income") {
    displayValue = totalIncome;
  } else {
    displayValue = totalExpense;
  }

  const isMainCard = type === "balance";

  return (
    <div
      className={`p-5 rounded-2xl shadow ${
        isMainCard
          ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white"
          : "bg-white dark:bg-gray-800 dark:text-white"
      }`}
    >
      <div className="flex justify-end items-center">
        <p></p>
        <select
          value={range}
          onChange={(e) => setRange(e.target.value)}
          className={`text-sm px-2 py-1 rounded ${
            isMainCard
              ? "bg-white/20 text-white"
              : "bg-gray-100 dark:bg-gray-700"
          }`}
        >
          <option value="7">7d</option>
          <option value="30">1m</option>
          <option value="90">3m</option>
        </select>
      </div>

      <div className="mt-5">
        <p className="text-sm opacity-70">{title}</p>
        <p className="text-2xl font-semibold mt-1">
          ₹{displayValue}
        </p>
      </div>
    </div>
  );
}

export default StatsCard;