import { useEffect, useState } from 'react'
import './App.css'
import Dashboard from './components/Dashboard'
import MonthTabs from './components/MonthTabs'
import PaymentModal from './components/PaymentModal'
import BillCard from './components/BillCard'
import IncomeForm from './components/IncomeForm'
import IncomeList from './components/IncomeList'

const STORAGE_KEY = 'invoice-share-bills'
const INCOME_STORAGE_KEY = 'invoice-share-incomes'

const TEST_CURRENT_MONTH_KEY = null
// const TEST_CURRENT_MONTH_KEY = '2026-07'

const defaultBills = [
  {
    id: 1,
    title: '家賃',
    amount: 80000,
    dueDate: '2026-06-25',
    priority: '高',
    isPaid: false,
    isFixed: true,
    memo: '毎月固定',
    paidDate: '',
    receiptImage: '',
    paidMemo: '',
  },
  {
    id: 2,
    title: '電気代',
    amount: 12500,
    dueDate: '2026-06-20',
    priority: '中',
    isPaid: false,
    isFixed: false,
    memo: '',
    paidDate: '',
    receiptImage: '',
    paidMemo: '',
  },
]

const getMonthKey = (dateText) => dateText.slice(0, 7)

const getCurrentMonthKey = () => {
  if (TEST_CURRENT_MONTH_KEY) return TEST_CURRENT_MONTH_KEY

  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  return `${year}-${month}`
}

const getMonthLabel = (monthKey) => {
  const [year, month] = monthKey.split('-')
  return `${year}年${Number(month)}月`
}

const createDateForMonth = (baseDate, targetMonthKey) => {
  const day = baseDate.slice(8, 10)
  return `${targetMonthKey}-${day}`
}

function App() {
  const currentMonthKey = getCurrentMonthKey()

  const [bills, setBills] = useState(() => {
    const savedBills = localStorage.getItem(STORAGE_KEY)
    return savedBills ? JSON.parse(savedBills) : defaultBills
  })

  const [incomes, setIncomes] = useState(() => {
    const savedIncomes = localStorage.getItem(INCOME_STORAGE_KEY)
    return savedIncomes ? JSON.parse(savedIncomes) : []
  })

  const [selectedMonth, setSelectedMonth] = useState(currentMonthKey)
  const [selectedBill, setSelectedBill] = useState(null)
  const [sortMode, setSortMode] = useState('dueDate')

  const [form, setForm] = useState({
    title: '',
    amount: '',
    dueDate: '',
    priority: '中',
    isFixed: false,
    memo: '',
  })

  const [incomeForm, setIncomeForm] = useState({
    title: '',
    amount: '',
    incomeDate: '',
    memo: '',
  })

  const [paymentForm, setPaymentForm] = useState({
    paidDate: '',
    receiptImage: '',
    paidMemo: '',
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bills))
  }, [bills])

  useEffect(() => {
    localStorage.setItem(INCOME_STORAGE_KEY, JSON.stringify(incomes))
  }, [incomes])

  const billMonthKeys = bills.map((bill) => getMonthKey(bill.dueDate))
  const incomeMonthKeys = incomes.map((income) => getMonthKey(income.incomeDate))
  const monthKeys = [
    ...new Set([...billMonthKeys, ...incomeMonthKeys, currentMonthKey]),
  ].sort()

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target

    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value,
    })
  }

  const handleIncomeChange = (event) => {
    const { name, value } = event.target

    setIncomeForm({
      ...incomeForm,
      [name]: value,
    })
  }

  const addIncome = (event) => {
    event.preventDefault()

    if (!incomeForm.title || !incomeForm.amount || !incomeForm.incomeDate) {
      alert('収入名・金額・入金日は必ず入力してください。')
      return
    }

    const newIncome = {
      id: Date.now(),
      title: incomeForm.title,
      amount: Number(incomeForm.amount),
      incomeDate: incomeForm.incomeDate,
      memo: incomeForm.memo,
    }

    setIncomes([...incomes, newIncome])
    setSelectedMonth(getMonthKey(incomeForm.incomeDate))

    setIncomeForm({
      title: '',
      amount: '',
      incomeDate: '',
      memo: '',
    })
  }

  const deleteIncome = (id) => {
    const result = confirm('この収入を削除しますか？')
    if (!result) return

    setIncomes(incomes.filter((income) => income.id !== id))
  }

  const handlePaymentChange = (event) => {
    const { name, value } = event.target

    setPaymentForm({
      ...paymentForm,
      [name]: value,
    })
  }

  const handleReceiptImageChange = (event) => {
    const file = event.target.files[0]
    if (!file) return

    const reader = new FileReader()

    reader.onload = () => {
      setPaymentForm({
        ...paymentForm,
        receiptImage: reader.result,
      })
    }

    reader.readAsDataURL(file)
  }

  const addBill = (event) => {
    event.preventDefault()

    if (!form.title || !form.amount || !form.dueDate) {
      alert('請求名・金額・期日は必ず入力してください。')
      return
    }

    const targetMonthKey = getMonthKey(form.dueDate)
    const isNewMonth = !monthKeys.includes(targetMonthKey)

    const newBill = {
      id: Date.now(),
      title: form.title,
      amount: Number(form.amount),
      dueDate: form.dueDate,
      priority: form.priority,
      isPaid: false,
      isFixed: form.isFixed,
      memo: form.memo,
      paidDate: '',
      receiptImage: '',
      paidMemo: '',
    }

    let nextBills = [...bills, newBill]

    if (isNewMonth) {
      const fixedBills = bills.filter((bill) => bill.isFixed)

      const copiedFixedBills = fixedBills
        .filter((fixedBill) => {
          const alreadyExists = nextBills.some(
            (bill) =>
              getMonthKey(bill.dueDate) === targetMonthKey &&
              bill.title === fixedBill.title
          )

          return !alreadyExists
        })
        .map((fixedBill) => ({
          ...fixedBill,
          id: Date.now() + Math.random(),
          dueDate: createDateForMonth(fixedBill.dueDate, targetMonthKey),
          isPaid: false,
          paidDate: '',
          receiptImage: '',
          paidMemo: '',
        }))

      nextBills = [...nextBills, ...copiedFixedBills]
    }

    setBills(nextBills)
    setSelectedMonth(targetMonthKey)

    setForm({
      title: '',
      amount: '',
      dueDate: '',
      priority: '中',
      isFixed: false,
      memo: '',
    })
  }

  const openPaymentModal = (bill) => {
    setSelectedBill(bill)
    setPaymentForm({
      paidDate: '',
      receiptImage: '',
      paidMemo: '',
    })
  }

  const closePaymentModal = () => {
    setSelectedBill(null)
    setPaymentForm({
      paidDate: '',
      receiptImage: '',
      paidMemo: '',
    })
  }

  const completePayment = () => {
    if (!paymentForm.paidDate || !paymentForm.receiptImage) {
      alert('支払い日と支払い証明画像は必ず入力してください。')
      return
    }

    setBills(
      bills.map((bill) =>
        bill.id === selectedBill.id
          ? {
              ...bill,
              isPaid: true,
              paidDate: paymentForm.paidDate,
              receiptImage: paymentForm.receiptImage,
              paidMemo: paymentForm.paidMemo,
            }
          : bill
      )
    )

    closePaymentModal()
  }

  const deleteBill = (id) => {
    const result = confirm('この請求を削除しますか？')
    if (!result) return

    setBills(bills.filter((bill) => bill.id !== id))
  }

  const visibleBills = bills
    .filter((bill) => {
      const billMonth = getMonthKey(bill.dueDate)

      if (billMonth === selectedMonth) return true
      if (!bill.isPaid && billMonth < selectedMonth) return true

      return false
    })
    .map((bill) => {
      const billMonth = getMonthKey(bill.dueDate)

      return {
        ...bill,
        isCarryoverSource:
          !bill.isPaid &&
          billMonth === selectedMonth &&
          billMonth < currentMonthKey,
        isOverdueCarryover:
          !bill.isPaid &&
          billMonth < selectedMonth &&
          selectedMonth >= currentMonthKey,
      }
    })

  const priorityOrder = {
    高: 1,
    中: 2,
    低: 3,
  }

  const sortedBills = [...visibleBills].sort((a, b) => {
    if (a.isPaid !== b.isPaid) return a.isPaid ? 1 : -1

    if (a.isOverdueCarryover !== b.isOverdueCarryover) {
      return a.isOverdueCarryover ? -1 : 1
    }

    switch (sortMode) {
      case 'amountAsc':
        return a.amount - b.amount

      case 'amountDesc':
        return b.amount - a.amount

      case 'priority':
        return priorityOrder[a.priority] - priorityOrder[b.priority]

      default:
        return new Date(a.dueDate) - new Date(b.dueDate)
    }
  })

  const visibleIncomes = incomes
    .filter((income) => getMonthKey(income.incomeDate) === selectedMonth)
    .sort((a, b) => new Date(a.incomeDate) - new Date(b.incomeDate))

  const unpaidBills = sortedBills.filter((bill) => !bill.isPaid)
  const paidBills = sortedBills.filter((bill) => bill.isPaid)

  const unpaidTotal = unpaidBills.reduce((total, bill) => total + bill.amount, 0)
  const paidTotal = paidBills.reduce((total, bill) => total + bill.amount, 0)
  const incomeTotal = visibleIncomes.reduce(
    (total, income) => total + income.amount,
    0
  )
  const overdueTotal = sortedBills
    .filter((bill) => bill.isOverdueCarryover)
    .reduce((total, bill) => total + bill.amount, 0)

  const balanceTotal = incomeTotal - unpaidTotal

  return (
    <div className="app">
      <h1>家計管理アプリ</h1>
      <p className="subtitle">
        収入と請求を月ごとに管理し、未納分は現在月以降から支払いできます。
      </p>

      <p className="current-month">
        現在月：{getMonthLabel(currentMonthKey)}
      </p>

      <IncomeForm
        incomeForm={incomeForm}
        onChange={handleIncomeChange}
        onAddIncome={addIncome}
      />

      <form className="bill-form" onSubmit={addBill}>
        <h2>請求を追加</h2>

        <label>
          請求名
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="例：水道代"
          />
        </label>

        <label>
          金額
          <input
            type="number"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            placeholder="例：5000"
          />
        </label>

        <label>
          支払い期日
          <input
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
          />
        </label>

        <label>
          優先順位
          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
          >
            <option value="高">高</option>
            <option value="中">中</option>
            <option value="低">低</option>
          </select>
        </label>

        <label className="checkbox-label">
          <input
            type="checkbox"
            name="isFixed"
            checked={form.isFixed}
            onChange={handleChange}
          />
          固定費にする
        </label>

        <label>
          備考
          <textarea
            name="memo"
            value={form.memo}
            onChange={handleChange}
            placeholder="メモがあれば入力"
          />
        </label>

        <button type="submit">追加</button>
      </form>

      <MonthTabs
        monthKeys={monthKeys}
        selectedMonth={selectedMonth}
        onSelectMonth={setSelectedMonth}
        getMonthLabel={getMonthLabel}
      />

      <h2 className="month-title">{getMonthLabel(selectedMonth)}</h2>

      <Dashboard
        incomeTotal={incomeTotal}
        balanceTotal={balanceTotal}
        unpaidTotal={unpaidTotal}
        unpaidCount={unpaidBills.length}
        paidTotal={paidTotal}
        paidCount={paidBills.length}
        overdueTotal={overdueTotal}
        overdueCount={
          sortedBills.filter((bill) => bill.isOverdueCarryover).length
        }
      />

      <IncomeList incomes={visibleIncomes} onDeleteIncome={deleteIncome} />

      <div className="sort-box">
        <label>
          請求の並び順
          <select
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value)}
          >
            <option value="dueDate">期日が近い順</option>
            <option value="amountAsc">金額が安い順</option>
            <option value="amountDesc">金額が高い順</option>
            <option value="priority">優先順位順</option>
          </select>
        </label>
      </div>

      <div className="bill-list">
        {sortedBills.length === 0 ? (
          <p className="empty-message">この月の請求はまだありません。</p>
        ) : (
          sortedBills.map((bill) => (
            <BillCard
              key={bill.id}
              bill={bill}
              currentMonthKey={currentMonthKey}
              getMonthKey={getMonthKey}
              getMonthLabel={getMonthLabel}
              onOpenPaymentModal={openPaymentModal}
              onDeleteBill={deleteBill}
            />
          ))
        )}
      </div>

      <PaymentModal
        selectedBill={selectedBill}
        paymentForm={paymentForm}
        onPaymentChange={handlePaymentChange}
        onReceiptImageChange={handleReceiptImageChange}
        onCompletePayment={completePayment}
        onClose={closePaymentModal}
      />
    </div>
  )
}

export default App