import { useEffect, useState } from "react";
import axios from "axios";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/orders").then((response) => {
      setOrders(response.data);
    }).catch((error) => {
      console.error("Error fetching orders:", error);
    });
  }, []);

  const updateStatus = (id, status) => {
    axios.put(`http://localhost:5000/orders/${id}`, { status }).then((response) => {
      setOrders(orders.map((order) => (order.id === id ? response.data : order)));
    });
  };

  return (
    <div>
      <h2>Orders</h2>
      <ul>
        {orders.map((order) => (
          <li key={order.id}>
            <strong>Customer:</strong> {order.customer_name || "No customer"}<br />
            <strong>Address:</strong> {order.customer_address || "No address"}<br />
            <strong>Phone:</strong> {order.customer_phone || "No phone"}<br />
            <strong>Order Total:</strong> ${order.total_price}<br />
            <strong>Status:</strong> {order.status || "No status"}<br />
            <button onClick={() => updateStatus(order.id, "completed")}>Complete</button>
            <button onClick={() => updateStatus(order.id, "cancelled")}>Cancel</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminOrders;
