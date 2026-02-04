import { useEffect, useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import ExpenseChart from "./components/ExpenseChart";
import Filters from "./components/Filters";

const CATEGORIES = ["Food", "Travel", "Bills", "Others"];

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState({ category: "", sort: "date" });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses([expense, ...expenses]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const filteredExpenses = [...expenses]
    .sort((a, b) => {
      if (filter.sort === "amount") return b.amount - a.amount;
      return new Date(b.date) - new Date(a.date);
    })
    .filter((e) => (filter.category ? e.category === filter.category : true));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 px-4 py-6 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-2">
            💰 Smart Expense Tracker
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Manage your finances efficiently
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-8">
          <div className="lg:col-span-2">
            <ExpenseForm onAdd={addExpense} categories={CATEGORIES} />
          </div>
          <div className="lg:col-span-1">
            <ExpenseChart expenses={filteredExpenses} categories={CATEGORIES} />
          </div>
        </div>

        <Filters categories={CATEGORIES} onChange={setFilter} />

        <ExpenseList expenses={filteredExpenses} onDelete={deleteExpense} />
      </div>
    </div>
  );
}

export default App;
