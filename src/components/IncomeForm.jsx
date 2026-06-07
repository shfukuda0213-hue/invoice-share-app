function IncomeForm({ incomeForm, onChange, onAddIncome, onClose }) {
  return (
    <div className="modal-backdrop">
      <div className="payment-modal">
        <h2>収入を追加</h2>

        <form onSubmit={onAddIncome}>
          <label>
            収入名
            <input type="text" name="title" value={incomeForm.title} onChange={onChange} placeholder="例：給料" />
          </label>

          <label>
            金額
            <input type="number" name="amount" value={incomeForm.amount} onChange={onChange} placeholder="例：300000" />
          </label>

          <label>
            入金日
            <input type="date" name="incomeDate" value={incomeForm.incomeDate} onChange={onChange} />
          </label>

          <label>
            備考
            <textarea name="memo" value={incomeForm.memo} onChange={onChange} placeholder="メモがあれば入力" />
          </label>

          <div className="button-row">
            <button type="button" className="delete-button" onClick={onClose}>
              キャンセル
            </button>
            <button type="submit">収入を追加</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default IncomeForm