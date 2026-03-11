import React, { useState } from "react";
import { FaEye } from "react-icons/fa";
import "./expenseFinance.css";

const Invoice = () => {
  const [activeTab, setActiveTab] = useState("invoices");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const [invoices, setInvoices] = useState([
    {
      no: "INV-2025-001",
      client: "ABC Corporation",
      email: "contact@abc.com",
      date: "2025-06-15",
      dueDate: "2025-07-15",
      amount: 413000,
      paid: 413000,
      status: "Paid",
    },
    {
      no: "INV-2025-002",
      client: "XYZ Ltd.",
      email: "info@xyz.com",
      date: "2025-06-12",
      dueDate: "2025-07-12",
      amount: 194700,
      paid: 100000,
      status: "Partially Paid",
    },
    {
      no: "INV-2025-003",
      client: "Tech Startup",
      email: "hello@techstartup.com",
      date: "2025-06-10",
      dueDate: "2025-07-10",
      amount: 59000,
      paid: 0,
      status: "Sent",
    },
    {
      no: "INV-2025-004",
      client: "Manufacturing Co.",
      email: "procurement@mfg.com",
      date: "2025-06-08",
      dueDate: "2025-06-08",
      amount: 708000,
      paid: 0,
      status: "Overdue",
    },
  ]);

  const totalInvoices = invoices.length;
  const totalValue = invoices.reduce((s, i) => s + i.amount, 0);
  const totalPaid = invoices.reduce((s, i) => s + i.paid, 0);
  const outstanding = totalValue - totalPaid;
  const paidCount = invoices.filter(i => i.status === "Paid").length;

  const exportInvoices = () => {
    const header = "Invoice,Client,Amount,Paid,Balance,Status";
    const rows = invoices.map(i =>
      [i.no, i.client, i.amount, i.paid, i.amount - i.paid, i.status].join(",")
    );
    const csv = [header, ...rows].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Invoices.csv";
    link.click();
  };

  const markPaid = (index) => {
    setInvoices(prev =>
      prev.map((inv, i) =>
        i === index ? { ...inv, paid: inv.amount, status: "Paid" } : inv
      )
    );
  };

  return (
    <div className="expense-page">

      <div className="page-header">
        <div>
          <h2>Invoice Manager</h2>
          <p>Create and manage client invoices</p>
        </div>

        <div className="header-actions">
          <button className="btn-light" onClick={exportInvoices}>Export</button>

          <button
            className="btn-primaryy"
            onClick={() => setShowCreateModal(true)}
          >
            + Create Invoice
          </button>
        </div>
      </div>

      <div className="summary-cards">
        <div className="summary-card">
          <span>Total Invoices</span>
          <strong>{totalInvoices}</strong>
        </div>

        <div className="summary-card">
          <span>Total Value</span>
          <strong>₹{totalValue.toLocaleString()}</strong>
        </div>

        <div className="summary-card">
          <span>Outstanding</span>
          <strong>₹{outstanding.toLocaleString()}</strong>
        </div>

        <div className="summary-card">
          <span>Paid</span>
          <strong>{paidCount}</strong>
        </div>
      </div>

      <div className="tabs">
        <button
          className={`tab ${activeTab==="invoices"?"active":""}`}
          onClick={()=>setActiveTab("invoices")}
        >
          Invoices
        </button>

        <button
          className={`tab ${activeTab==="payments"?"active":""}`}
          onClick={()=>setActiveTab("payments")}
        >
          Payments
        </button>

        <button
          className={`tab ${activeTab==="reports"?"active":""}`}
          onClick={()=>setActiveTab("reports")}
        >
          Reports
        </button>
      </div>

      {activeTab === "invoices" && (
        <div className="table-card">

          <h3>Invoice List</h3>

          <div className="filters">
            <input placeholder="Search invoices..." />
            <select><option>All Status</option></select>
            <select><option>All Payments</option></select>
          </div>

          <table>
            <thead>
              <tr>
                <th>Invoice #</th>
                <th>Client</th>
                <th>Date</th>
                <th>Due Date</th>
                <th>Amount</th>
                <th>Paid</th>
                <th>Balance</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {invoices.map((i, idx) => (
                <tr key={idx}>

                  <td>{i.no}</td>

                  <td>
                    {i.client}
                    <br />
                    <small>{i.email}</small>
                  </td>

                  <td>{i.date}</td>

                  <td>{i.dueDate}</td>

                  <td>₹{i.amount.toLocaleString()}</td>

                  <td>₹{i.paid.toLocaleString()}</td>

                  <td>₹{(i.amount - i.paid).toLocaleString()}</td>

                  <td>
                    <span
                      className={`badge ${
                        i.status==="Paid"
                          ? "success"
                          : i.status==="Overdue"
                          ? "danger"
                          : "warning"
                      }`}
                    >
                      {i.status}
                    </span>
                  </td>

                  <td className="action-buttons">

                    <button
                      className="btn-light"
                      onClick={()=>{setSelectedInvoice(i);setShowViewModal(true);}}
                    >
                      <FaEye />
                    </button>

                    {i.status !== "Paid" && (
                      <button
                        className="btn-primaryy"
                        onClick={()=>markPaid(idx)}
                      >
                        Mark Paid
                      </button>
                    )}

                    <button
                      className="btn-light"
                      onClick={()=>alert("Downloading invoice...")}
                    >
                      Download
                    </button>

                  </td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>
      )}

      {activeTab === "payments" && (
        <div className="table-card">
          <h3>Payments</h3>
          <p>Invoice payment history will be displayed here.</p>
        </div>
      )}

      {activeTab === "reports" && (
        <div className="table-card">
          <h3>Reports</h3>
          <p>Invoice & payment reports will be displayed here.</p>
        </div>
      )}

      {showViewModal && selectedInvoice && (
        <div className="modal-overlay">

          <div className="modal">

            <div className="modal-header">
              <h3>Invoice Details</h3>

              <button
                className="close-btn"
                onClick={()=>setShowViewModal(false)}
              >
                ×
              </button>
            </div>

            <pre>{JSON.stringify(selectedInvoice, null, 2)}</pre>

          </div>

        </div>
      )}

      {showCreateModal && (
        <div className="modal-overlay">

          <div className="modal">

            <div className="modal-header">
              <h3>Create Invoice</h3>

              <button
                className="close-btn"
                onClick={()=>setShowCreateModal(false)}
              >
                ×
              </button>
            </div>

            <div className="grid">
              <input placeholder="Client Name" />
              <input placeholder="Amount" />
              <input type="date" />
              <input type="date" />
            </div>

            <div className="modal-actions">

              <button
                className="btn-light"
                onClick={()=>setShowCreateModal(false)}
              >
                Cancel
              </button>

              <button
                className="btn-primary"
                onClick={()=>setShowCreateModal(false)}
              >
                Save
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default Invoice;