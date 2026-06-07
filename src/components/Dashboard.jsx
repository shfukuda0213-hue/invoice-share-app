function Dashboard({
  unpaidTotal = 0,
  unpaidCount = 0,
  paidTotal = 0,
  paidCount = 0,
  overdueTotal = 0,
  overdueCount = 0,
}) {
  return (
    <div className="dashboard">
      <div className="dashboard-card danger">
        <p>未払い合計</p>
        <strong>{Number(unpaidTotal).toLocaleString()}円</strong>
        <span>{unpaidCount}件</span>
      </div>

      <div className="dashboard-card">
        <p>支払い済み</p>
        <strong>{Number(paidTotal).toLocaleString()}円</strong>
        <span>{paidCount}件</span>
      </div>

      <div className="dashboard-card warning">
        <p>未納繰越</p>
        <strong>{Number(overdueTotal).toLocaleString()}円</strong>
        <span>{overdueCount}件</span>
      </div>
    </div>
  )
}

export default Dashboard