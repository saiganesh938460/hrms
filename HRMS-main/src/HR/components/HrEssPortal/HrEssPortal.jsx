import React, { useState } from "react";
import "./HrEssPortal.css";
import {
  FaUserCircle,
  FaCalendarCheck,
  FaWallet,
  FaClock,
  FaFileAlt,
  FaBullhorn,
  FaSearch,
  FaTasks,
  FaUmbrellaBeach
} from "react-icons/fa";

const HrEssPortal = () => {

  const [showApplyModal, setShowApplyModal] = useState(false);

  const employeeStore = {
    EMP030: {
      name: "Divya",
      role: "Frontend Developer",
      salary: "61,000",
      attendance: "22 / 24 Days",
      leaves: "12 Days",
      expenses: "Pending",
      tasks: [{ title: "Submit Weekly Report", priority: "High" }],
      holidays: [{ name: "Holi", date: "March 14" }],
      updates: [
        { title: "Payroll Processed", desc: "Salary approved by finance" }
      ]
    }
  };

  const [empId, setEmpId] = useState("EMP030");
  const [employee, setEmployee] = useState(employeeStore["EMP030"]);

  const handleSearch = () => {
    const emp = employeeStore[empId.toUpperCase()];
    if (emp) setEmployee(emp);
    else alert("Employee ID not found");
  };

  const handleClockOut = () => {
    alert("Clock Out Successful");
  };

  return (
    <div className="hr-ess-container">

      <h1>HR ESS Portal</h1>

      <div className="hr-ess-header">

        <div className="hr-ess-user">
          <FaUserCircle className="hr-ess-avatar" />

          <div>
            <h2>Hello, {employee.name}</h2>
            <p>{employee.role} • ID: {empId}</p>
          </div>
        </div>

        <div className="hr-ess-actions">

          <div className="hr-search-box">
            <FaSearch className="hr-search-icon" />

            <input
              type="text"
              value={empId}
              onChange={(e) => setEmpId(e.target.value)}
              placeholder="Search Employee ID"
            />
          </div>

          <button className="hr-btn-primary" onClick={handleSearch}>
            Search
          </button>

          <button
            className="hr-btn-outline"
            onClick={() => setShowApplyModal(true)}
          >
            Apply Leave
          </button>

          <button className="hr-btn-primary" onClick={handleClockOut}>
            Clock Out
          </button>

        </div>
      </div>


      <div className="hr-ess-stats">

        <StatCard
          title="Attendance"
          value={employee.attendance}
          icon={<FaClock />}
        />

        <StatCard
          title="Leaves Left"
          value={employee.leaves}
          icon={<FaCalendarCheck />}
        />

        <StatCard
          title="Net Salary"
          value={`₹${employee.salary}`}
          icon={<FaWallet />}
        />

        <StatCard
          title="Expenses"
          value={employee.expenses}
          icon={<FaFileAlt />}
        />

      </div>


      <div className="hr-ess-main">

        <Section title="My Tasks" icon={<FaTasks />}>
          {employee.tasks.map((task, i) => (
            <div key={i} className="hr-task-item">
              <span>{task.title}</span>
              <span className="hr-priority">{task.priority}</span>
            </div>
          ))}
        </Section>

        <Section title="Recent Updates" icon={<FaBullhorn />}>
          {employee.updates.map((u, i) => (
            <div key={i} className="hr-update-item">
              <h5>{u.title}</h5>
              <p>{u.desc}</p>
            </div>
          ))}
        </Section>

        <Section title="Upcoming Holidays" icon={<FaUmbrellaBeach />}>
          {employee.holidays.map((h, i) => (
            <div key={i} className="hr-holiday-item">
              <span>{h.name}</span>
              <span>{h.date}</span>
            </div>
          ))}
        </Section>

      </div>

    </div>
  );
};


const StatCard = ({ title, value, icon }) => (
  <div className="hr-stat-card">
    <div className="hr-stat-header">
      <span>{title}</span>
      <span className="hr-stat-icon">{icon}</span>
    </div>
    <h3>{value}</h3>
  </div>
);

const Section = ({ title, icon, children }) => (
  <div className="hr-ess-section">
    <h4>{icon} {title}</h4>
    {children}
  </div>
);

export default HrEssPortal;