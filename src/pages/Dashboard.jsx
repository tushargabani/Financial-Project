import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import StatsCard from "../components/StatsCard";
import PieChartComponent from "../components/PieChartComponent";
import BalanceChart from "../components/BalanceChart";

function Dashboard() {
  const { transactions } = useContext(AppContext);

  if (!transactions.length) {
    return <p className="text-gray-500 dark:text-gray-400">No data available</p>;
  }

  return (
    <div>
      <h1 className="text-xl font-semibold mb-6">Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-5">
        <StatsCard title="Total Balance" type="balance" transactions={transactions} />
        <StatsCard title="Income" type="income" transactions={transactions} />
        <StatsCard title="Expenses" type="expense" transactions={transactions} />
      </div>

      <div className="mt-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
        <BalanceChart />
      </div>

      <div className="mt-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
        <PieChartComponent />
      </div>
    </div>
  );
}

export default Dashboard;