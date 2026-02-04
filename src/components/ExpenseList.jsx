function ExpenseList({ expenses, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      {expenses.length === 0 && (
        <div className="text-center py-12 sm:py-16">
          <p className="text-gray-500 text-base sm:text-lg">
            📭 No expenses found.
          </p>
          <p className="text-gray-400 text-xs sm:text-sm mt-2">
            Start adding expenses to track your spending
          </p>
        </div>
      )}
      {expenses.length > 0 && (
        <div className="divide-y divide-gray-200">
          {expenses.map((exp) => (
            <div
              key={exp.id}
              className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-4 sm:p-5 hover:bg-blue-50 transition-colors duration-200 gap-3 sm:gap-0"
            >
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <p className="font-semibold text-base sm:text-lg text-gray-800">
                    ₹{exp.amount.toLocaleString("en-IN")}
                  </p>
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs sm:text-sm font-medium px-3 py-1 rounded-full w-fit">
                    {exp.category}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-500 mt-2 sm:mt-1">
                  📅{" "}
                  {new Date(exp.date).toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}{" "}
                  {exp.note && `| 📝 ${exp.note}`}
                </p>
              </div>
              <button
                onClick={() => onDelete(exp.id)}
                className="w-full sm:w-auto px-4 py-2 bg-red-100 hover:bg-red-500 text-red-600 hover:text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm"
              >
                🗑️ Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ExpenseList;
