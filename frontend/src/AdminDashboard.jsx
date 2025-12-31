import React from "react";
import { Link } from "react-router-dom";
import "../src/styles/AdminDashboard.css"; // Make sure to create this CSS file for styling

const AdminDashboard = () => {
  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <div className="admin-actions">
        <div className="admin-action">
          <Link to="/admin/products" className="admin-action-link">
            <button className="admin-action-btn">Manage Products</button>
          </Link>
        </div>
        <div className="admin-action">
          <Link to="/admin/orders" className="admin-action-link">
            <button className="admin-action-btn">Manage Orders</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
