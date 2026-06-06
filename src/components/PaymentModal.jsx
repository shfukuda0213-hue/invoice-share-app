function PaymentModal({
  selectedBill,
  paymentForm,
  onPaymentChange,
  onReceiptImageChange,
  onCompletePayment,
  onClose,
}) {
  if (!selectedBill) {
    return null
  }

  return (
    <div className="modal-backdrop">
      <div className="payment-modal">
        <h2>支払い完了登録</h2>
        <p className="modal-target">
          {selectedBill.title} / {selectedBill.amount.toLocaleString()}円
        </p>

        <label>
          支払い日
          <input
            type="date"
            name="paidDate"
            value={paymentForm.paidDate}
            onChange={onPaymentChange}
          />
        </label>

        <label>
          支払い証明画像
          <input
            type="file"
            accept="image/*"
            onChange={onReceiptImageChange}
          />
        </label>

        {paymentForm.receiptImage && (
          <img
            src={paymentForm.receiptImage}
            alt="選択した支払い証明"
            className="receipt-preview"
          />
        )}

        <label>
          支払い備考
          <textarea
            name="paidMemo"
            value={paymentForm.paidMemo}
            onChange={onPaymentChange}
            placeholder="例：PayPayで支払い"
          />
        </label>

        <div className="button-row">
          <button type="button" onClick={onCompletePayment}>
            完了
          </button>

          <button type="button" className="delete-button" onClick={onClose}>
            キャンセル
          </button>
        </div>
      </div>
    </div>
  )
}

export default PaymentModal