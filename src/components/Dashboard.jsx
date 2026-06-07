function Dashboard({
  incomeTotal = 0,
  paidTotal = 0,
  balanceTotal = 0,
  currentMonthTotal = 0,
  overdueTotal = 0,
  unpaidTotal = 0,
}) {

  console.log({
    incomeTotal,
    paidTotal,
    balanceTotal,
    currentMonthTotal,
    overdueTotal,
    unpaidTotal,
  })

  return (
    <div className="dashboard">
      <div className="dashboard-row income">
        <span>収入</span>
        <strong>{incomeTotal.toLocaleString()}円</strong>
      </div>

      <div className="dashboard-row paid">
        <span>支払い済み</span>
        <strong>{paidTotal.toLocaleString()}円</strong>
      </div>

      <div className="dashboard-row balance">
        <span>残金</span>
        <strong>{balanceTotal.toLocaleString()}円</strong>
      </div>

      <div className="dashboard-row current">
        <span>今月請求額</span>
        <strong>{currentMonthTotal.toLocaleString()}円</strong>
      </div>

      <div className="dashboard-row carryover">
        <span>先月繰越額</span>
        <strong>{overdueTotal.toLocaleString()}円</strong>
      </div>

      <div className="dashboard-row unpaid">
        <span>未払い合計</span>
        <strong>{unpaidTotal.toLocaleString()}円</strong>
      </div>
    </div>
  )
}

export default Dashboard