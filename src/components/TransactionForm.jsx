import { useState, useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";

function TransactionForm({ closeModal, editData }) {
  const { transactions, setTransactions } = useContext(AppContext);

  const [formData, setFormData] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  useEffect(() => {
    if (editData) {
      setFormData(editData);
    }
  }, [editData]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editData) {
      const updatedList = transactions.map((item) =>
        item.id === editData.id
          ? { ...formData, id: editData.id }
          : item
      );

      setTransactions(updatedList);
    } else {
      const newItem = {
        ...formData,
        id: Date.now(),
        amount: Number(formData.amount),
      };

      setTransactions([...transactions, newItem]);
    }

    closeModal();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-800 p-6 rounded-xl w-80 space-y-4"
      >
        <h2 className="text-lg font-semibold">
          {editData ? "Edit Transaction" : "Add Transaction"}
        </h2>
        <input
          type="date"
          required
          value={formData.date}
          onChange={(e) => handleChange("date", e.target.value)}
          className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
        />
        <input
          type="number"
          placeholder="Amount"
          required
          value={formData.amount}
          onChange={(e) => handleChange("amount", e.target.value)}
          className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
        />

        <input
          type="text"
          placeholder="Category"
          required
          value={formData.category}
          onChange={(e) => handleChange("category", e.target.value)}
          className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
        />

        <select
          value={formData.type}
          onChange={(e) => handleChange("type", e.target.value)}
          className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <div className="flex justify-between pt-2">
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            Save
          </button>

          <button
            type="button"
            onClick={closeModal}
            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500 transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default TransactionForm;