import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function Insights() {
  const { transactions } = useContext(AppContext);

  const expenses = transactions.filter((t) => t.type === "expense");
  const income = transactions.filter((t) => t.type === "income");

  if (!transactions.length) {
    return <p className="text-gray-500">No data available</p>;
  }

  // category
  const categoryMap = {};
  expenses.forEach((t) => {
    categoryMap[t.category] =
      (categoryMap[t.category] || 0) + t.amount;
  });

  const sortedCategories = Object.entries(categoryMap).sort(
    (a, b) => b[1] - a[1]
  );

  const topCategory = sortedCategories[0]?.[0];
  const topAmount = sortedCategories[0]?.[1];

  // total
  const totalIncome = income.reduce((a, b) => a + b.amount, 0);
  const totalExpense = expenses.reduce((a, b) => a + b.amount, 0);
  const balance = totalIncome - totalExpense;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6 text-center">
        Finance Insights
      </h1>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
          <h3 className="font-semibold mb-4">
            Top Spending Category
          </h3>
          <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 flex items-center justify-center text-white font-bold text-xl">
            32%
          </div>
          <div className="mt-5 text-center">
            <p className="font-semibold">{topCategory}</p>
            <p className="text-gray-500 text-sm">
              Highest Spending
            </p>
          </div>
        </div>
        <div className="bg-gradient-to-b from-blue-900 to-blue-800 text-white p-6 rounded-xl shadow text-center">
          <h3 className="font-semibold mb-4">
            Financial Overview
          </h3>
          <div className="border-t border-white/20 py-4">
            <p className="text-sm opacity-70">Total Balance</p>
            <h2 className="text-2xl font-bold text-white">
              ₹{balance}
            </h2>
          </div>
          <div className="border-t border-white/20 py-4">
            <p className="text-sm opacity-70">Total Income</p>
            <h2 className="text-xl font-bold text-white">
              ₹{totalIncome}
            </h2>
          </div>
          <div className="border-t border-white/20 py-4">
            <p className="text-sm opacity-70">Total Expenses</p>
            <h2 className="text-xl font-bold text-white">
              ₹{totalExpense}
            </h2>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
          <h3 className="font-semibold mb-4">
            Key Insights
          </h3>
          <ul className="space-y-3 text-sm list-disc pl-5">
            <li>
              Spending is increasing this month
            </li>
            <li>
              Highest spending is on <strong>{topCategory}</strong>
            </li>
            <li>
              Try to reduce expenses to improve savings
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Insights;