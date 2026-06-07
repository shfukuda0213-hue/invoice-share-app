import { useState } from 'react'

function BillCard({
  bill,
  currentMonthKey,
  getMonthKey,
  getMonthLabel,
  onOpenPaymentModal,
  onDeleteBill,
}) {
  const [showPaidDetail, setShowPaidDetail] = useState(false)

  return (
    <div
      className={`bill-card ${bill.isPaid ? 'paid' : ''} ${
        bill.isOverdueCarryover ? 'overdue-carryover' : ''
      } ${bill.isCarryoverSource ? 'carryover-source' : ''}`}
    >
      <div className="bill-header">
        <div>
          <h2>
            {bill.title}
            {bill.isFixed && <span className="fixed-badge">固定</span>}
          </h2>

          {bill.isCarryoverSource && (
            <p className="carryover-source-label">
              {getMonthLabel(currentMonthKey)}へ繰り越し中
            </p>
          )}

          {bill.isOverdueCarryover && (
            <p className="overdue-label">
              未納・{getMonthLabel(getMonthKey(bill.dueDate))}分
            </p>
          )}

          <p className="memo">{bill.memo || '備考なし'}</p>
        </div>

        <span className={bill.isPaid ? 'status paid-label' : 'status'}>
          {bill.isPaid ? '支払い済み' : '未払い'}
        </span>
      </div>

      <div className="bill-info">
        <p>金額：{bill.amount.toLocaleString()}円</p>
        <p>期日：{bill.dueDate}</p>
        <p>優先順位：{bill.priority}</p>

        {bill.isPaid && (
          <>
            <p>支払日：{bill.paidDate || '未登録'}</p>

            <button
              type="button"
              className="detail-toggle"
              onClick={() => setShowPaidDetail(!showPaidDetail)}
            >
              {showPaidDetail ? '▲ 詳細を閉じる' : '▼ 詳細を見る'}
            </button>

            {showPaidDetail && (
              <div className="paid-detail">
                <p>支払い備考：{bill.paidMemo || 'なし'}</p>

                {bill.receiptImage && (
                  <img
                    src={bill.receiptImage}
                    alt="支払い証明"
                    className="receipt-thumbnail"
                  />
                )}
              </div>
            )}
          </>
        )}
      </div>

      <div className="button-row">
        <button
          type="button"
          disabled={bill.isPaid || bill.isCarryoverSource}
          onClick={() => onOpenPaymentModal(bill)}
        >
          {bill.isCarryoverSource ? '繰り越し中' : '支払い完了'}
        </button>

        <button
          type="button"
          className="delete-button"
          onClick={() => onDeleteBill(bill.id)}
        >
          削除
        </button>
      </div>
    </div>
  )
}

export default BillCard