import { createContext, useState, useEffect } from "react";
import { fetchTransactions } from "../services/api";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("");
  const [role, setRole] = useState("viewer");


  // load transactions
  useEffect(() => {
    const saved = localStorage.getItem("transactions");
    if (saved) {
      setTransactions(JSON.parse(saved));
    } else {
      fetchTransactions().then((data) => setTransactions(data));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <AppContext.Provider
      value={{
        transactions,
        setTransactions,
        search,
        setSearch,
        typeFilter,
        setTypeFilter,
        sortBy,
        setSortBy,
        role,
        setRole,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};