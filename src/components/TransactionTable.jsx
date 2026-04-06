import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { exportJSON } from "../utils/export";

function TransactionTable({ setEditData, setShowModal }) {
  const {
    transactions,
    search,
    typeFilter,
    setTypeFilter,
    sortBy,
    setSortBy,
    role,
  } = useContext(AppContext);

  const [selected, setSelected] = useState([]);

  // 🔍 Filtering
  let filtered = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  if (typeFilter !== "all") {
    filtered = filtered.filter((t) => t.type === typeFilter);
  }

  if (sortBy === "amount") {
    filtered.sort((a, b) => b.amount - a.amount);
  }

  if (sortBy === "date") {
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  // ✅ Checkbox logic
  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((i) => i !== id)
        : [...prev, id]
    );
  };

  const selectAll = () => {
    if (selected.length === filtered.length) {
      setSelected([]);
    } else {
      setSelected(filtered.map((t) => t.id));
    }
  };

  const selectedData = filtered.filter((t) =>
    selected.includes(t.id)
  );

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-4">
        <select
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-2 border rounded dark:bg-gray-700"
        >
          <option value="">Sort</option>
          <option value="amount">Amount</option>
          <option value="date">Date</option>
        </select>
        <select
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-3 py-2 border rounded dark:bg-gray-700"
        >
          <option value="all">All Status</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <button
          onClick={() => exportJSON(selectedData)}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Export Selected
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left bg-white dark:bg-gray-800 rounded-xl overflow-hidden">
          <thead className="bg-gray-100 dark:bg-gray-700 text-sm">
            <tr>
              <th className="p-3">
                <input
                  type="checkbox"
                  checked={selected.length === filtered.length}
                  onChange={selectAll}
                />
              </th>
              <th className="p-3">Transaction ID</th>
              <th className="p-3">Category</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Date</th>
              <th className="p-3">Status</th>
              {role === "admin" && <th className="p-3">Action</th>}
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => (
              <tr
                key={t.id}
                className="border-t hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <td className="p-3">
                  <input
                    type="checkbox"
                    checked={selected.includes(t.id)}
                    onChange={() => toggleSelect(t.id)}
                  />
                </td>
                <td className="p-3">TXN-{t.id}</td>
                <td className="p-3">{t.category}</td>
                <td
                  className={`p-3 font-semibold ${
                    t.type === "income"
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {t.type === "income" ? "+" : "-"}₹{t.amount}
                </td>
                <td className="p-3">{t.date}</td>
                <td className="p-3 text-green-500">Completed</td>
                {role === "admin" && (
                  <td className="p-3">
                    <button
                      onClick={() => {
                        setEditData(t);
                        setShowModal(true);
                      }}
                      className="text-blue-500"
                    >
                      Edit
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TransactionTable;