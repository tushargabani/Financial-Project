export const fetchTransactions = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          date: "2026-03-01",
          amount: 5000,
          category: "Salary",
          type: "income",
        },
        {
          id: 2,
          date: "2026-03-05",
          amount: 800,
          category: "Food",
          type: "expense",
        },
      ]);
    }, 1000);
  });
};