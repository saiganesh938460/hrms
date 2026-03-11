import React, { useState } from "react";
import "./expenseFinance.css";

const DailyExpenseEntry = () => {

  const [expenses, setExpenses] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [selectedExpense, setSelectedExpense] = useState(null);

  const [newExpense, setNewExpense] = useState({
    date: "",
    amount: "",
    category: "",
    description: "",
    vendor: "",
    payment: "",
    receipt: false,
    status: "Pending",
  });

  /* ================= SUMMARY ================= */

  const todayTotal = expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
  const pendingCount = expenses.filter(e => e.status === "Pending").length;
  const approvedCount = expenses.filter(e => e.status === "Approved").length;

  /* ================= FORM CHANGE ================= */

  const handleChange = (e) => {

    const { name, value, type, files } = e.target;

    if (type === "file") {
      setNewExpense(prev => ({ ...prev, receipt: files.length > 0 }));
    } else {
      setNewExpense(prev => ({ ...prev, [name]: value }));
    }

  };

  /* ================= ADD EXPENSE ================= */

  const handleSubmit = () => {

    if (!newExpense.date || !newExpense.amount || !newExpense.category) {
      alert("Please fill required fields");
      return;
    }

    setExpenses(prev => [...prev, { ...newExpense }]);

    setNewExpense({
      date: "",
      amount: "",
      category: "",
      description: "",
      vendor: "",
      payment: "",
      receipt: false,
      status: "Pending",
    });

    setShowModal(false);

  };

  /* ================= APPROVE / REJECT ================= */

  const updateStatus = (index, status) => {

    setExpenses(prev =>
      prev.map((e, i) =>
        i === index ? { ...e, status } : e
      )
    );

  };

  /* ================= VIEW ================= */

  const openView = (expense) => {
    setSelectedExpense(expense);
    setShowViewModal(true);
  };

  /* ================= EXPORT CSV ================= */

  const exportCSV = () => {

    if (expenses.length === 0) {
      alert("No data to export");
      return;
    }

    const header =
      "Date,Category,Description,Vendor,Amount,Payment Mode,Receipt,Status";

    const rows = expenses.map(e =>
      [
        e.date,
        e.category,
        e.description,
        e.vendor,
        e.amount,
        e.payment,
        e.receipt ? "Available" : "Missing",
        e.status
      ].join(",")
    );

    const csv = [header, ...rows].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "Expense_Report.csv";
    link.click();

  };

  /* ================= BULK UPLOAD ================= */

  const handleBulkUpload = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = (evt) => {

      const lines = evt.target.result.split("\n").slice(1);

      const data = lines
        .filter(l => l.trim())
        .map(row => {

          const [date, category, description, vendor, amount, payment] =
            row.split(",");

          return {
            date,
            category,
            description,
            vendor,
            amount,
            payment,
            receipt: false,
            status: "Pending",
          };

        });

      setExpenses(prev => [...prev, ...data]);

      setShowBulkModal(false);

    };

    reader.readAsText(file);

  };

  return (

    <div className="expense-page">

      {/* HEADER */}

      <div className="page-header">

        <div>
          <h2>Daily Expense Entry</h2>
          <p>Record and manage daily business expenses</p>
        </div>

        <div className="header-actions">

          <button
            className="btn-light"
            onClick={() => setShowBulkModal(true)}
          >
            Bulk Upload
          </button>

          <button
            className="btn-light"
            onClick={exportCSV}
          >
            Export
          </button>

          <button
            className="btn-primaryy"
            onClick={() => setShowModal(true)}
          >
            + Add Expense
          </button>

        </div>

      </div>

      {/* SUMMARY */}

      <div className="summary-cards">

        <div className="summary-card">
          <span>Today's Expenses</span>
          <strong>₹{todayTotal}</strong>
        </div>

        <div className="summary-card">
          <span>Pending Approval</span>
          <strong>{pendingCount}</strong>
        </div>

        <div className="summary-card">
          <span>Approved</span>
          <strong>{approvedCount}</strong>
        </div>

      </div>

      {/* TABLE */}

      <div className="table-card">

        <h3>Expense Entries</h3>

        <table>

          <thead>

            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Description</th>
              <th>Vendor</th>
              <th>Amount</th>
              <th>Payment</th>
              <th>Receipt</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>

          </thead>

          <tbody>

            {expenses.length === 0 && (
              <tr>
                <td colSpan="9" style={{ textAlign: "center" }}>
                  No data
                </td>
              </tr>
            )}

            {expenses.map((e, i) => (

              <tr key={i}>

                <td>{e.date}</td>
                <td>{e.category}</td>
                <td>{e.description}</td>
                <td>{e.vendor}</td>
                <td>₹{e.amount}</td>
                <td>{e.payment}</td>

                <td>
                  <span className={`badge ${e.receipt ? "success" : "danger"}`}>
                    {e.receipt ? "Available" : "Missing"}
                  </span>
                </td>

                <td>
                  <span className={`badge ${
                    e.status === "Approved"
                      ? "success"
                      : e.status === "Rejected"
                      ? "danger"
                      : "warning"
                  }`}>
                    {e.status}
                  </span>
                </td>

                <td className="action-buttons">

                  <button
                    className="btn-light"
                    onClick={() => openView(e)}
                  >
                    👁
                  </button>

                  {e.status === "Pending" && (
                    <>
                      <button
                        className="btn-primaryy"
                        onClick={() => updateStatus(i, "Approved")}
                      >
                        Approve
                      </button>

                      <button
                        className="btn-light"
                        onClick={() => updateStatus(i, "Rejected")}
                      >
                        Cancel
                      </button>
                    </>
                  )}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* ADD EXPENSE MODAL */}

      {showModal && (

        <div className="modal-overlay">

          <div className="modal">

            <div className="modal-header">
              <h3>Add New Expense</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>

            <div className="grid">

              <input type="date" name="date" value={newExpense.date} onChange={handleChange} />

              <input name="amount" placeholder="Amount" value={newExpense.amount} onChange={handleChange} />

              <select name="category" value={newExpense.category} onChange={handleChange}>
                <option value="">Select Category</option>
                <option>Office Supplies</option>
                <option>Travel</option>
                <option>Utilities</option>
                <option>Food & Beverages</option>
                <option>Marketing</option>
              </select>

              <select name="payment" value={newExpense.payment} onChange={handleChange}>
                <option value="">Payment Mode</option>
                <option>Cash</option>
                <option>Card</option>
                <option>Online</option>
              </select>

            </div>

            <textarea
              name="description"
              placeholder="Description"
              value={newExpense.description}
              onChange={handleChange}
            />

            <input
              name="vendor"
              placeholder="Vendor"
              value={newExpense.vendor}
              onChange={handleChange}
            />

            <input type="file" onChange={handleChange} />

            <div className="modal-actions">

              <button
                className="btn-light"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>

              <button
                className="btn-primaryy"
                onClick={handleSubmit}
              >
                Submit for Approval
              </button>

            </div>

          </div>

        </div>

      )}

      {/* BULK UPLOAD */}

      {showBulkModal && (

        <div className="modal-overlay">

          <div className="modal">

            <div className="modal-header">

              <h3>Bulk Upload Expenses</h3>

              <button className="close-btn" onClick={() => setShowBulkModal(false)}>×</button>

            </div>

            <p>CSV: Date, Category, Description, Vendor, Amount, Payment</p>

            <input type="file" accept=".csv" onChange={handleBulkUpload} />

          </div>

        </div>

      )}

      {/* VIEW EXPENSE DETAILS */}

      {showViewModal && selectedExpense && (

        <div className="modal-overlay">

          <div className="modal">

            <div className="modal-header">

              <h3>Expense Details</h3>

              <button
                className="close-btn"
                onClick={() => setShowViewModal(false)}
              >
                ×
              </button>

            </div>

            <div className="details-box">

              <p><strong>Date:</strong> {selectedExpense.date}</p>
              <p><strong>Category:</strong> {selectedExpense.category}</p>
              <p><strong>Description:</strong> {selectedExpense.description}</p>
              <p><strong>Vendor:</strong> {selectedExpense.vendor}</p>
              <p><strong>Amount:</strong> ₹{selectedExpense.amount}</p>
              <p><strong>Payment Mode:</strong> {selectedExpense.payment}</p>
              <p><strong>Receipt:</strong> {selectedExpense.receipt ? "Available" : "Missing"}</p>
              <p><strong>Status:</strong> {selectedExpense.status}</p>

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

export default DailyExpenseEntry;