function IncomeList({ incomes, onDeleteIncome }) {
  if (incomes.length === 0) {
    return <p className="empty-message">この月の収入はまだありません。</p>
  }

  return (
    <div className="income-list">
      {incomes.map((income) => (
        <div className="income-card" key={income.id}>
          <div>
            <h2>{income.title}</h2>
            <p>{income.memo || '備考なし'}</p>
            <p>金額：{income.amount.toLocaleString()}円</p>
            <p>入金日：{income.incomeDate}</p>
          </div>

          <button
            type="button"
            className="delete-button"
            onClick={() => onDeleteIncome(income.id)}
          >
            削除
          </button>
        </div>
      ))}
    </div>
  )
}

export default IncomeList