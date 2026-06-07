function BillForm({ form, onChange, onAddBill, onClose }) {
  return (
    <div className="modal-backdrop">
      <div className="payment-modal">
        <h2>請求を追加</h2>

        <form onSubmit={onAddBill}>
          <label>
            請求名
            <input type="text" name="title" value={form.title} onChange={onChange} placeholder="例：水道代" />
          </label>

          <label>
            金額
            <input type="number" name="amount" value={form.amount} onChange={onChange} placeholder="例：5000" />
          </label>

          <label>
            支払い期日
            <input type="date" name="dueDate" value={form.dueDate} onChange={onChange} />
          </label>

          <label>
            優先順位
            <select name="priority" value={form.priority} onChange={onChange}>
              <option value="高">高</option>
              <option value="中">中</option>
              <option value="低">低</option>
            </select>
          </label>

          <label className="checkbox-label">
            <input type="checkbox" name="isFixed" checked={form.isFixed} onChange={onChange} />
            固定費にする
          </label>

          <label>
            備考
            <textarea name="memo" value={form.memo} onChange={onChange} placeholder="メモがあれば入力" />
          </label>

          <div className="button-row">
            <button type="button" className="delete-button" onClick={onClose}>
              キャンセル
            </button>
            <button type="submit">追加</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default BillForm