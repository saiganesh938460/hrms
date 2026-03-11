import React, { useState } from "react";
import { FaEye } from "react-icons/fa";
import "./expenseFinance.css";

const VendorPayment = () => {

  const [activeTab, setActiveTab] = useState("payments");
  const [showRecordModal, setShowRecordModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);

  const [selectedPayment, setSelectedPayment] = useState(null);

  /* ================= PAYMENTS ================= */

  const [payments, setPayments] = useState([
    {
      vendor: "Office Supplies Co.",
      code: "VS001",
      invoice: "INV-2025-001",
      invoiceDate: "2025-06-01",
      dueDate: "2025-06-30",
      amount: 25000,
      balance: 25000,
      priority: "Medium",
      status: "Pending",
    },
    {
      vendor: "Tech Solutions Ltd.",
      code: "TS002",
      invoice: "INV-2025-002",
      invoiceDate: "2025-06-05",
      dueDate: "2025-07-05",
      amount: 150000,
      balance: 0,
      priority: "High",
      status: "Paid",
    },
  ]);

  /* ================= FORM ================= */

  const [paymentForm, setPaymentForm] = useState({
    vendor: "",
    invoice: "",
    amount: "",
    mode: "Cash",
  });

  /* ================= SUMMARY ================= */

  const totalOutstanding = payments.reduce((s, p) => s + p.balance, 0);
  const overdueCount = payments.filter(p => p.status === "Overdue").length;
  const pendingApproval = payments.filter(p => p.status === "Pending").length;

  /* ================= EXPORT ================= */

  const exportPayments = () => {
    const header = "Vendor,Invoice,Due Date,Amount,Balance,Status";

    const rows = payments.map(p =>
      [p.vendor, p.invoice, p.dueDate, p.amount, p.balance, p.status].join(",")
    );

    const csv = [header, ...rows].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "Vendor_Payments.csv";
    link.click();
  };

  /* ================= PAY NOW ================= */

  const payNow = (index) => {

    setPayments(prev =>
      prev.map((p, i) =>
        i === index
          ? { ...p, balance: 0, status: "Paid" }
          : p
      )
    );

  };

  /* ================= SAVE PAYMENT ================= */

  const savePayment = () => {

    const payAmount = Number(paymentForm.amount);

    if (!paymentForm.invoice || !payAmount) {
      alert("Enter Invoice & Amount");
      return;
    }

    setPayments(prev =>
      prev.map(p => {

        if (p.invoice === paymentForm.invoice) {

          const newBalance = p.balance - payAmount;

          return {
            ...p,
            balance: newBalance < 0 ? 0 : newBalance,
            status: newBalance <= 0 ? "Paid" : "Processing",
          };
        }

        return p;
      })
    );

    setPaymentForm({
      vendor: "",
      invoice: "",
      amount: "",
      mode: "Cash",
    });

    setShowRecordModal(false);
  };

  return (
    <div className="expense-page">

      {/* HEADER */}

      <div className="page-header">
        <div>
          <h2>Vendor Payment</h2>
          <p>Manage vendor payments and outstanding invoices</p>
        </div>

        <div className="header-actions">
          <button className="btn-light" onClick={exportPayments}>Export</button>

          <button
            className="btn-light"
            onClick={() => setShowBulkModal(true)}
          >
            Bulk Payment
          </button>

          <button
            className="btn-primaryy"
            onClick={() => setShowRecordModal(true)}
          >
            + Record Payment
          </button>
        </div>
      </div>

      {/* SUMMARY */}

      <div className="summary-cards">

        <div className="summary-card">
          <span>Total Outstanding</span>
          <strong>₹{totalOutstanding}</strong>
        </div>

        <div className="summary-card">
          <span>Overdue</span>
          <strong>{overdueCount}</strong>
        </div>

        <div className="summary-card">
          <span>Pending Approval</span>
          <strong>{pendingApproval}</strong>
        </div>

        <div className="summary-card">
          <span>Selected</span>
          <strong>0</strong>
        </div>

      </div>

      {/* TABS */}

      <div className="tabs">

        <button
          className={`tab ${activeTab === "payments" ? "active" : ""}`}
          onClick={() => setActiveTab("payments")}
        >
          Payments
        </button>

        <button
          className={`tab ${activeTab === "vendors" ? "active" : ""}`}
          onClick={() => setActiveTab("vendors")}
        >
          Vendors
        </button>

        <button
          className={`tab ${activeTab === "reports" ? "active" : ""}`}
          onClick={() => setActiveTab("reports")}
        >
          Reports
        </button>

      </div>

      {/* PAYMENTS TABLE */}

      {activeTab === "payments" && (

        <div className="table-card">

          <h3>Vendor Payments</h3>

          <table>

            <thead>

              <tr>
                <th>Vendor</th>
                <th>Invoice</th>
                <th>Due Date</th>
                <th>Amount</th>
                <th>Balance</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {payments.map((p, i) => (

                <tr key={i}>

                  <td>
                    {p.vendor}
                    <br />
                    <small>{p.code}</small>
                  </td>

                  <td>
                    {p.invoice}
                    <br />
                    <small>{p.invoiceDate}</small>
                  </td>

                  <td>{p.dueDate}</td>

                  <td>₹{p.amount}</td>

                  <td>₹{p.balance}</td>

                  <td>{p.priority}</td>

                  <td>

                    <span
                      className={`badge ${
                        p.status === "Paid"
                          ? "success"
                          : p.status === "Overdue"
                          ? "danger"
                          : "warning"
                      }`}
                    >
                      {p.status}
                    </span>

                  </td>

                  <td className="action-buttons">

                    {p.balance > 0 && (

                      <button
                        className="btn-primaryy"
                        onClick={() => payNow(i)}
                      >
                        Pay
                      </button>

                    )}

                    <button
                      className="btn-light"
                      onClick={() => {
                        setSelectedPayment(p);
                        setShowViewModal(true);
                      }}
                    >
                      <FaEye />
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

      {/* RECORD PAYMENT MODAL */}

      {showRecordModal && (

        <div className="modal-overlay">

          <div className="modal">

            <div className="modal-header">
              <h3>Record Payment</h3>

              <button
                className="close-btn"
                onClick={() => setShowRecordModal(false)}
              >
                ×
              </button>
            </div>

            <div className="grid">

              <input
                placeholder="Invoice No"
                value={paymentForm.invoice}
                onChange={(e) =>
                  setPaymentForm({
                    ...paymentForm,
                    invoice: e.target.value,
                  })
                }
              />

              <input
                placeholder="Amount"
                value={paymentForm.amount}
                onChange={(e) =>
                  setPaymentForm({
                    ...paymentForm,
                    amount: e.target.value,
                  })
                }
              />

              <select
                value={paymentForm.mode}
                onChange={(e) =>
                  setPaymentForm({
                    ...paymentForm,
                    mode: e.target.value,
                  })
                }
              >
                <option>Cash</option>
                <option>Bank</option>
                <option>UPI</option>
              </select>

            </div>

            <div className="modal-actions">

              <button
                className="btn-light"
                onClick={() => setShowRecordModal(false)}
              >
                Cancel
              </button>

              <button
                className="btn-primaryy"
                onClick={savePayment}
              >
                Save
              </button>

            </div>

          </div>

        </div>

      )}

      {/* BULK PAYMENT */}

      {showBulkModal && (

        <div className="modal-overlay">

          <div className="modal">

            <div className="modal-header">

              <h3>Bulk Payment</h3>

              <button
                className="close-btn"
                onClick={() => setShowBulkModal(false)}
              >
                ×
              </button>

            </div>

            <p>Bulk payment processing will be implemented here.</p>

            <div className="modal-actions">

              <button
                className="btn-primaryy"
                onClick={() => setShowBulkModal(false)}
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

      {/* VIEW PAYMENT DETAILS */}

      {showViewModal && selectedPayment && (

        <div className="modal-overlay">

          <div className="modal">

            <div className="modal-header">

              <h3>Payment Details</h3>

              <button
                className="close-btn"
                onClick={() => setShowViewModal(false)}
              >
                ×
              </button>

            </div>

            <div className="details-box">

              <p><strong>Vendor:</strong> {selectedPayment.vendor}</p>

              <p><strong>Vendor Code:</strong> {selectedPayment.code}</p>

              <p><strong>Invoice:</strong> {selectedPayment.invoice}</p>

              <p><strong>Invoice Date:</strong> {selectedPayment.invoiceDate}</p>

              <p><strong>Due Date:</strong> {selectedPayment.dueDate}</p>

              <p><strong>Amount:</strong> ₹{selectedPayment.amount}</p>

              <p><strong>Balance:</strong> ₹{selectedPayment.balance}</p>

              <p><strong>Priority:</strong> {selectedPayment.priority}</p>

              <p><strong>Status:</strong> {selectedPayment.status}</p>

            </div>

            <div style={{ marginTop: "20px" }}>
              <button
                className="btn-primaryy"
                onClick={() => setShowViewModal(false)}
              >
                Close
              </button>
            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default VendorPayment;