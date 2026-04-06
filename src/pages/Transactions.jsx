import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import TransactionTable from "../components/TransactionTable";
import TransactionForm from "../components/TransactionForm";

function Transactions() {
  const { setSearch, role } = useContext(AppContext);

  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);

  return (
    <div>
      <h1 className="text-xl font-semibold mb-6">Transactions</h1>
      <div className="flex gap-4 mb-5 justify-between">
        <input
          placeholder="Search..."
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-2 rounded w-1/2 dark:bg-gray-800 dark:border-gray-700"
        />
        {role === "admin" && (
          <button
            onClick={() => setShowModal(true)}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            + Add
          </button>
        )}
      </div>
      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
        <TransactionTable
          setEditData={setEditData}
          setShowModal={setShowModal}
        />
      </div>
      {showModal && (
        <TransactionForm
          closeModal={() => setShowModal(false)}
          editData={editData}
        />
      )}
    </div>
  );
}

export default Transactions;