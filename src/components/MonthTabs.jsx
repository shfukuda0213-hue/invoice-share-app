function MonthTabs({ monthKeys, selectedMonth, onSelectMonth, getMonthLabel }) {
  return (
    <div className="month-tabs">
      {monthKeys.map((monthKey) => (
        <button
          key={monthKey}
          type="button"
          className={`month-tab ${selectedMonth === monthKey ? 'active' : ''}`}
          onClick={() => onSelectMonth(monthKey)}
        >
          {getMonthLabel(monthKey)}
        </button>
      ))}
    </div>
  )
}

export default MonthTabs