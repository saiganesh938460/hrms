import React, { useState } from "react";
import { FaEye } from "react-icons/fa";
import "./expenseFinance.css";

const Quotation = () => {

  const [activeTab, setActiveTab] = useState("quotations");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedQuote, setSelectedQuote] = useState(null);

  const [quotations, setQuotations] = useState([
    {
      no: "QUO-2025-001",
      client: "ABC Corporation",
      email: "contact@abc.com",
      date: "2025-06-15",
      validTill: "2025-07-15",
      amount: 413000,
      priority: "High",
      status: "Sent",
    },
    {
      no: "QUO-2025-002",
      client: "XYZ Ltd.",
      email: "info@xyz.com",
      date: "2025-06-12",
      validTill: "2025-07-12",
      amount: 194700,
      priority: "Medium",
      status: "Accepted",
    },
    {
      no: "QUO-2025-003",
      client: "Tech Startup",
      email: "hello@techstartup.com",
      date: "2025-06-10",
      validTill: "2025-07-10",
      amount: 59000,
      priority: "Low",
      status: "Draft",
    },
  ]);

  const clients = [
    { name: "ABC Corporation", email: "contact@abc.com", phone: "9876543210" },
    { name: "XYZ Ltd.", email: "info@xyz.com", phone: "9123456780" },
    { name: "Tech Startup", email: "hello@techstartup.com", phone: "9000011111" },
  ];

  const templates = [
    { name: "Standard Quotation", description: "Default quotation format" },
    { name: "IT Services Template", description: "For software & IT services" },
    { name: "Manufacturing Template", description: "For manufacturing quotes" },
  ];

  const totalValue = quotations.reduce((s, q) => s + q.amount, 0);
  const acceptedCount = quotations.filter(q => q.status === "Accepted").length;
  const pendingCount = quotations.filter(q => q.status === "Sent").length;

  const exportCSV = () => {

    const header = "Quotation,Client,Date,Valid Till,Amount,Status";

    const rows = quotations.map(q =>
      [q.no, q.client, q.date, q.validTill, q.amount, q.status].join(",")
    );

    const csv = [header, ...rows].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "Quotations.csv";
    link.click();

  };

  const deleteQuote = (index) => {

    if (window.confirm("Delete this quotation?")) {
      setQuotations(prev => prev.filter((_, i) => i !== index));
    }

  };

  return (

    <div className="expense-page">

      {/* HEADER */}

      <div className="page-header">

        <div>
          <h2>Quotation Manager</h2>
          <p>Create and manage client quotations</p>
        </div>

        <div className="header-actions">

          <button className="btn-light" onClick={exportCSV}>
            Export
          </button>

          <button
            className="btn-primaryy"
            onClick={() => setShowCreateModal(true)}
          >
            + Create Quotation
          </button>

        </div>

      </div>

      {/* SUMMARY */}

      <div className="summary-cards">

        <div className="summary-card">
          <span>Total Quotations</span>
          <strong>{quotations.length}</strong>
        </div>

        <div className="summary-card">
          <span>Total Value</span>
          <strong>₹{totalValue.toLocaleString()}</strong>
        </div>

        <div className="summary-card">
          <span>Accepted</span>
          <strong>{acceptedCount}</strong>
        </div>

        <div className="summary-card">
          <span>Pending</span>
          <strong>{pendingCount}</strong>
        </div>

      </div>

      {/* TABS */}

      <div className="tabs">

        <button
          className={`tab ${activeTab==="quotations"?"active":""}`}
          onClick={()=>setActiveTab("quotations")}
        >
          Quotations
        </button>

        <button
          className={`tab ${activeTab==="clients"?"active":""}`}
          onClick={()=>setActiveTab("clients")}
        >
          Clients
        </button>

        <button
          className={`tab ${activeTab==="templates"?"active":""}`}
          onClick={()=>setActiveTab("templates")}
        >
          Templates
        </button>

      </div>

      {/* QUOTATIONS TABLE */}

      {activeTab === "quotations" && (

        <div className="table-card">

          <h3>Quotation List</h3>

          <table>

            <thead>

              <tr>
                <th>Quotation #</th>
                <th>Client</th>
                <th>Date</th>
                <th>Valid Until</th>
                <th>Amount</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {quotations.map((q, i) => (

                <tr key={i}>

                  <td>{q.no}</td>

                  <td>
                    {q.client}
                    <br/>
                    <small>{q.email}</small>
                  </td>

                  <td>{q.date}</td>

                  <td>{q.validTill}</td>

                  <td>₹{q.amount.toLocaleString()}</td>

                  <td>{q.priority}</td>

                  <td>
                    <span
                      className={`badge ${
                        q.status==="Accepted"
                          ?"success"
                          :q.status==="Draft"
                          ?"warning"
                          :"danger"
                      }`}
                    >
                      {q.status}
                    </span>
                  </td>

                  <td className="action-buttons">

                    <button
                      className="btn-light"
                      onClick={()=>{
                        setSelectedQuote(q);
                        setShowViewModal(true);
                      }}
                    >
                      <FaEye />
                    </button>

                    <button className="btn-light">Edit</button>

                    <button
                      className="btn-light"
                      onClick={()=>deleteQuote(i)}
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

      {/* CLIENT TAB */}

      {activeTab === "clients" && (

        <div className="table-card">

          <h3>Clients</h3>

          <table>

            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
              </tr>
            </thead>

            <tbody>

              {clients.map((c,i)=>(
                <tr key={i}>
                  <td>{c.name}</td>
                  <td>{c.email}</td>
                  <td>{c.phone}</td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

      )}

      {/* TEMPLATE TAB */}

      {activeTab === "templates" && (

        <div className="table-card">

          <h3>Templates</h3>

          <table>

            <thead>
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {templates.map((t,i)=>(
                <tr key={i}>
                  <td>{t.name}</td>
                  <td>{t.description}</td>
                  <td>
                    <button className="btn-primaryy">
                      Use Template
                    </button>
                  </td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

      )}

      {/* VIEW QUOTATION MODAL */}

      {showViewModal && selectedQuote && (

        <div className="modal-overlay">

          <div className="modal">

            <div className="modal-header">

              <h3>Quotation Details</h3>

              <button
                className="close-btn"
                onClick={()=>setShowViewModal(false)}
              >
                ×
              </button>

            </div>

            <div className="details-box">

              <p><strong>Quotation No:</strong> {selectedQuote.no}</p>

              <p><strong>Client Name:</strong> {selectedQuote.client}</p>

              <p><strong>Email:</strong> {selectedQuote.email}</p>

              <p><strong>Date:</strong> {selectedQuote.date}</p>

              <p><strong>Valid Till:</strong> {selectedQuote.validTill}</p>

              <p><strong>Amount:</strong> ₹{selectedQuote.amount.toLocaleString()}</p>

              <p><strong>Priority:</strong> {selectedQuote.priority}</p>

              <p><strong>Status:</strong> {selectedQuote.status}</p>

            </div>

            <div style={{marginTop:"20px"}}>

              <button
                className="btn-primaryy"
                onClick={()=>setShowViewModal(false)}
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

      {/* CREATE QUOTATION MODAL */}

      {showCreateModal && (

        <div className="modal-overlay">

          <div className="modal">

            <div className="modal-header">

              <h3>Create Quotation</h3>

              <button
                className="close-btn"
                onClick={()=>setShowCreateModal(false)}
              >
                ×
              </button>

            </div>

            <div className="grid">

              <input placeholder="Client Name"/>

              <input placeholder="Amount"/>

              <select>
                <option>Draft</option>
                <option>Sent</option>
              </select>

              <select>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>

            </div>

            <div className="modal-actions">

              <button
                className="btn-light"
                onClick={()=>setShowCreateModal(false)}
              >
                Cancel
              </button>

              <button
                className="btn-primaryy"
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

export default Quotation;