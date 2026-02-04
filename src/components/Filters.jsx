function Filters({ categories, onChange }) {
  return (
    <div className="mb-8">
      <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-4">
          Filters & Sort
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
              Filter by Category
            </label>
            <select
              className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-sm sm:text-base"
              onChange={(e) =>
                onChange((prev) => ({ ...prev, category: e.target.value }))
              }
            >
              <option value="">📊 All Categories</option>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
              Sort By
            </label>
            <select
              className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-sm sm:text-base"
              onChange={(e) =>
                onChange((prev) => ({ ...prev, sort: e.target.value }))
              }
            >
              <option value="date">📅 Latest First</option>
              <option value="amount">💰 Highest Amount</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Filters;
