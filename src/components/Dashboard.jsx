function Dashboard({
  incomeTotal,
  balanceTotal,
  unpaidTotal,
  unpaidCount,
  paidTotal,
  paidCount,
  overdueTotal,
  overdueCount,
}) {
  return (
    <div className="dashboard">
      <div className="dashboard-card income">
        <p>収入合計</p>
        <strong>{incomeTotal.toLocaleString()}円</strong>
        <span>この月の入金</span>
      </div>

      <div className={`dashboard-card ${balanceTotal < 0 ? 'danger' : ''}`}>
        <p>残高見込み</p>
        <strong>{balanceTotal.toLocaleString()}円</strong>
        <span>収入 − 未払い</span>
      </div>

      <div className="dashboard-card danger">
        <p>未払い合計</p>
        <strong>{unpaidTotal.toLocaleString()}円</strong>
        <span>{unpaidCount}件</span>
      </div>

      <div className="dashboard-card">
        <p>支払い済み</p>
        <strong>{paidTotal.toLocaleString()}円</strong>
        <span>{paidCount}件</span>
      </div>

      <div className="dashboard-card warning">
        <p>未納繰越</p>
        <strong>{overdueTotal.toLocaleString()}円</strong>
        <span>{overdueCount}件</span>
      </div>
    </div>
  )
}

export default Dashboard