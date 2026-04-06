import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function PieChartComponent() {
  const { transactions } = useContext(AppContext);

  // get only expense
  const expenses = transactions.filter((t) => t.type === "expense");

  // group by category
  const categoryMap = {};
  expenses.forEach((t) => {
    categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
  });

  const categories = Object.entries(categoryMap);

  if (categories.length === 0) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow text-center text-gray-500">
        No spending data available
      </div>
    );
  }

  // sort largest first
  categories.sort((a, b) => b[1] - a[1]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      
      <h3 className="font-semibold text-lg mb-6">Spending Breakdown</h3>

      <div className="relative flex justify-center items-center h-[350px]">

        {categories[0] && (
          <div className="absolute left-10 top-10 w-44 h-44 md:w-56 md:h-56 bg-blue-500 text-white rounded-full flex flex-col justify-center items-center shadow-lg">
            <p className="text-xl font-bold">
              ₹{categories[0][1]}
            </p>
            <p className="text-sm">{categories[0][0]}</p>
          </div>
        )}

        {categories[1] && (
          <div className="absolute right-10 top-16 w-28 h-28 md:w-36 md:h-36 bg-pink-500 text-white rounded-full flex flex-col justify-center items-center shadow-lg">
            <p className="font-bold">
              ₹{categories[1][1]}
            </p>
            <p className="text-xs">{categories[1][0]}</p>
          </div>
        )}

        {categories[2] && (
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-36 h-36 md:w-44 md:h-44 bg-yellow-400 text-white rounded-full flex flex-col justify-center items-center shadow-lg">
            <p className="font-bold">
              ₹{categories[2][1]}
            </p>
            <p className="text-sm">{categories[2][0]}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default PieChartComponent;