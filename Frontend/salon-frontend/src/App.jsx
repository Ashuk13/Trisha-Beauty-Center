
import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:8081/api";

function App() {
  const [activePage, setActivePage] = useState("dashboard");

  // DATA
  const [customers, setCustomers] = useState([]);
  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [bookingTime, setBookingTime] = useState("");

  // CUSTOMER FORM
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [editCustomerId, setEditCustomerId] = useState(null);

  // SERVICE FORM
  const [serviceName, setServiceName] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");
  const [editServiceId, setEditServiceId] = useState(null);

  // BOOKING FORM
  const [bookingCustomer, setBookingCustomer] = useState("");
  const [bookingService, setBookingService] = useState("");
  const [bookingDate, setBookingDate] = useState("");
 
  const [bookingStatus, setBookingStatus] = useState("Pending");
  const [editBookingId, setEditBookingId] = useState(null);

  // MESSAGE
  const [message, setMessage] = useState("");

  // CURRENT DATE
  const today = new Date().toLocaleDateString("en-CA");

  // LOAD CUSTOMERS
  const loadCustomers = async () => {
    try {
      const response = await fetch(`${API}/customers`);
      if (!response.ok) throw new Error("Unable to load customers");
      setCustomers(await response.json());
    } catch (error) {
      console.error(error);
    }
  };

  // LOAD SERVICES
  const loadServices = async () => {
    try {
      const response = await fetch(`${API}/services`);
      if (!response.ok) throw new Error("Unable to load services");
      setServices(await response.json());
    } catch (error) {
      console.error(error);
    }
  };

  // LOAD BOOKINGS
  const loadBookings = async () => {
    try {
      const response = await fetch(`${API}/bookings`);
      if (!response.ok) throw new Error("Unable to load bookings");
      setBookings(await response.json());
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadCustomers();
    loadServices();
    loadBookings();
  }, []);

  // MESSAGE
  const showMessage = (text) => {
    setMessage(text);
    window.setTimeout(() => setMessage(""), 3000);
  };

  // CUSTOMER CRUD
  const resetCustomerForm = () => {
    setCustomerName("");
    setPhone("");
    setEmail("");
    setEditCustomerId(null);
  };

  const handleCustomerSubmit = async (e) => {
    e.preventDefault();

    const customer = { customerName, phone, email };

    const url = editCustomerId
      ? `${API}/customers/${editCustomerId}`
      : `${API}/customers`;

    try {
      const response = await fetch(url, {
        method: editCustomerId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(customer),
      });

      if (!response.ok) throw new Error("Customer save failed");

      showMessage(
        editCustomerId
          ? "Customer Updated Successfully!"
          : "Customer Added Successfully!"
      );

      resetCustomerForm();
      loadCustomers();
    } catch (error) {
      showMessage("Unable to save customer. Check backend.");
      console.error(error);
    }
  };

  const editCustomer = (customer) => {
    setCustomerName(customer.customerName);
    setPhone(customer.phone);
    setEmail(customer.email);
    setEditCustomerId(customer.customerId);
    setActivePage("customers");
  };

  const deleteCustomer = async (id) => {
    if (!window.confirm("Delete this customer?")) return;

    try {
      const response = await fetch(`${API}/customers/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Delete failed");

      showMessage("Customer Deleted Successfully!");
      loadCustomers();
    } catch (error) {
      showMessage("Unable to delete customer.");
    }
  };

  // SERVICE CRUD
  const resetServiceForm = () => {
    setServiceName("");
    setPrice("");
    setDuration("");
    setEditServiceId(null);
  };

  const handleServiceSubmit = async (e) => {
    e.preventDefault();

    const service = {
      serviceName,
      price: Number(price),
      duration: Number(duration),
    };

    const url = editServiceId
      ? `${API}/services/${editServiceId}`
      : `${API}/services`;

    try {
      const response = await fetch(url, {
        method: editServiceId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(service),
      });

      if (!response.ok) throw new Error("Service save failed");

      showMessage(
        editServiceId
          ? "Service Updated Successfully!"
          : "Service Added Successfully!"
      );

      resetServiceForm();
      loadServices();
    } catch (error) {
      showMessage("Unable to save service. Check backend.");
      console.error(error);
    }
  };

  const editService = (service) => {
    setServiceName(service.serviceName);
    setPrice(service.price);
    setDuration(service.duration);
    setEditServiceId(service.serviceId);
    setActivePage("services");
  };

  const deleteService = async (id) => {
    if (!window.confirm("Delete this service?")) return;

    try {
      const response = await fetch(`${API}/services/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Delete failed");

      showMessage("Service Deleted Successfully!");
      loadServices();
    } catch (error) {
      showMessage("Unable to delete service.");
    }
  };

  // BOOKING CRUD
  const resetBookingForm = () => {
    setBookingCustomer("");
    setBookingService("");
    setBookingDate("");
    setBookingTime("");
    setBookingStatus("Pending");
    setEditBookingId(null);
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();

    const booking = {
      customerName: bookingCustomer,
      serviceName: bookingService,
      bookingDate,
      bookingTime,
      bookingStatus,
    };

    const url = editBookingId
      ? `${API}/bookings/${editBookingId}`
      : `${API}/bookings`;

    try {
      const response = await fetch(url, {
        method: editBookingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(booking),
      });

      if (!response.ok) {
        const errorText = await response.text();

        throw new Error(
          errorText || "Unable to save booking."
        );
      }

      showMessage(
        editBookingId
          ? "Booking Updated Successfully!"
          : "Booking Added Successfully!"
      );

      resetBookingForm();
      loadBookings();
    } catch (error) {
      showMessage(error.message);
      console.error(error);
    }
  };

  const editBooking = (booking) => {
    setBookingCustomer(booking.customerName);
    setBookingService(booking.serviceName);
    setBookingDate(booking.bookingDate);

    // Convert backend time into HTML time input format
    setBookingTime(
      booking.bookingTime
        ? booking.bookingTime.substring(0, 5)
        : ""
    );

    setBookingStatus(booking.bookingStatus);
    setEditBookingId(booking.bookingId);
    setActivePage("bookings");
  };

  const deleteBooking = async (id) => {
    if (!window.confirm("Delete this booking?")) return;

    try {
      const response = await fetch(`${API}/bookings/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Delete failed");

      showMessage("Booking Deleted Successfully!");
      loadBookings();
    } catch (error) {
      showMessage("Unable to delete booking.");
    }
  };

  // FORMAT TIME
  const formatTime = (time) => {
    if (!time) return "Not Set";

    const [hours, minutes] = time.split(":");
    const date = new Date();
    date.setHours(Number(hours), Number(minutes), 0);

    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };
  

  // NAVIGATION
  const navItems = [
    { id: "dashboard", icon: "⌂", label: "Dashboard" },
    { id: "customers", icon: "♙", label: "Customers" },
    { id: "services", icon: "✧", label: "Services" },
    { id: "bookings", icon: "▣", label: "Bookings" },
  ];

  return (
    <div className="app-layout">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">✿</div>
          <div>
            <h2>Trisha</h2>
            <span>BEAUTY CENTER</span>
          </div>
        </div>

        <p className="menu-title">MAIN MENU</p>

        <nav className="side-menu">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={
                activePage === item.id
                  ? "nav-link active"
                  : "nav-link"
              }
              onClick={() => setActivePage(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="salon-avatar">T</div>
          <div>
            <strong>Trisha Beauty Center</strong>
            <small>Salon Admin Panel</small>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <p className="top-small">WELCOME TO</p>
            <h2>Trisha Beauty Center</h2>
          </div>

          <div className="admin-profile">
            <div className="admin-icon">A</div>
            <div>
              <strong>Admin</strong>
              <small>Administrator</small>
            </div>
          </div>
        </header>

        {message && (
          <div className="toast">{message}</div>
        )}

        {/* DASHBOARD */}
        {activePage === "dashboard" && (
          <section>
            <div className="welcome-banner">
              <div>
                <span className="welcome-label">
                  SALON MANAGEMENT SYSTEM
                </span>

                <h1>Beauty Begins Here!</h1>

                <p>
                  Manage your customers, services and appointments with ease.
                </p>

                <button
                  className="banner-button"
                  onClick={() => setActivePage("bookings")}
                >
                  + Create New Booking
                </button>
              </div>

              <div className="banner-flower">✿</div>
            </div>

            <div className="section-heading">
              <div>
                <h2>Dashboard Overview</h2>
                <p>Here is your salon business summary.</p>
              </div>
            </div>

            <div className="stats-grid">

              <div className="stat-card pink-card">
                <div className="stat-top">
                  <span>Total Customers</span>
                  <div className="stat-icon">♙</div>
                </div>
                <h1>{customers.length}</h1>
                <p>Registered customers</p>
              </div>

              <div className="stat-card purple-card">
                <div className="stat-top">
                  <span>Total Services</span>
                  <div className="stat-icon">✧</div>
                </div>
                <h1>{services.length}</h1>
                <p>Available salon services</p>
              </div>

              <div className="stat-card peach-card">
                <div className="stat-top">
                  <span>Total Bookings</span>
                  <div className="stat-icon">▣</div>
                </div>
                <h1>{bookings.length}</h1>
                <p>All appointments</p>
              </div>
            </div>

            <div className="dashboard-bottom">

              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Recent Bookings</h3>
                    <p>Latest salon appointments</p>
                  </div>

                  <button
                    className="text-button"
                    onClick={() => setActivePage("bookings")}
                  >
                    View All →
                  </button>
                </div>

                {bookings.length === 0 ? (
                  <div className="empty-state">
                    <span>▣</span>
                    <p>No bookings available yet.</p>
                  </div>
                ) : (
                  bookings.slice(-5).reverse().map((booking) => (
                    <div
                      className="recent-item"
                      key={booking.bookingId}
                    >
                      <div className="recent-icon">✿</div>

                      <div className="recent-info">
                        <strong>{booking.customerName}</strong>
                        <small>
                          {booking.serviceName} · {booking.bookingDate}
                        </small>
                        <small>
                          <span className="time-label">
                            ◷ {formatTime(booking.bookingTime)}
                          </span>
                        </small>
                      </div>

                      <span
                        className={`status ${booking.bookingStatus?.toLowerCase()}`}
                      >
                        {booking.bookingStatus}
                      </span>
                    </div>
                  ))
                )}
              </div>

              <div className="panel quick-panel">
                <h3>Quick Actions</h3>
                <p>Manage your salon easily.</p>

                <button onClick={() => setActivePage("customers")}>
                  <span>♙</span> Add Customer <b>→</b>
                </button>

                <button onClick={() => setActivePage("services")}>
                  <span>✧</span> Add Service <b>→</b>
                </button>

                <button onClick={() => setActivePage("bookings")}>
                  <span>▣</span> New Booking <b>→</b>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* CUSTOMERS */}
        {activePage === "customers" && (
          <section>
            <div className="page-heading">
              <div>
                <span className="page-label">SALON MANAGEMENT</span>
                <h1>Customer Management</h1>
                <p>Manage your salon customer information.</p>
              </div>

              <div className="heading-decoration">♙</div>
            </div>

            <div className="form-card">
              <h3>
                {editCustomerId
                  ? "✎ Update Customer"
                  : "+ Add New Customer"}
              </h3>

              <form onSubmit={handleCustomerSubmit}>
                <div className="form-grid">

                  <div className="form-group">
                    <label>Customer Name</label>
                    <input
                      type="text"
                      placeholder="Enter customer name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      placeholder="Enter phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group full-width">
                    <label>Email Address</label>
                    <input
                      type="email"
                      placeholder="Enter email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button className="primary-button" type="submit">
                    {editCustomerId
                      ? "Update Customer"
                      : "+ Add Customer"}
                  </button>

                  <button
                    className="cancel-button"
                    type="button"
                    onClick={resetCustomerForm}
                  >
                    Clear
                  </button>
                </div>
              </form>
            </div>

            <div className="list-card">
              <div className="list-heading">
                <div>
                  <h3>Customer List</h3>
                  <p>{customers.length} customers registered</p>
                </div>
              </div>

              {customers.length === 0 ? (
                <div className="empty-state">
                  <span>♙</span>
                  <p>No customers found. Add your first customer.</p>
                </div>
              ) : (
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Customer Name</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {customers.map((customer) => (
                        <tr key={customer.customerId}>
                          <td>#{customer.customerId}</td>
                          <td>
                            <strong>{customer.customerName}</strong>
                          </td>
                          <td>{customer.phone}</td>
                          <td>{customer.email}</td>

                          <td className="action-cell">
                            <button
                              className="edit-button"
                              onClick={() => editCustomer(customer)}
                            >
                              Edit
                            </button>

                            <button
                              className="delete-button"
                              onClick={() =>
                                deleteCustomer(customer.customerId)
                              }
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
            </div>
          </section>
        )}

        {/* SERVICES */}
        {activePage === "services" && (
          <section>
            <div className="page-heading">
              <div>
                <span className="page-label">SALON MANAGEMENT</span>
                <h1>Service Management</h1>
                <p>Manage your salon services and pricing.</p>
              </div>

              <div className="heading-decoration">✧</div>
            </div>

            <div className="form-card">
              <h3>
                {editServiceId
                  ? "✎ Update Service"
                  : "+ Add New Service"}
              </h3>

              <form onSubmit={handleServiceSubmit}>
                <div className="form-grid">

                  <div className="form-group">
                    <label>Service Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Hair Spa"
                      value={serviceName}
                      onChange={(e) => setServiceName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Price (₹)</label>
                    <input
                      type="number"
                      placeholder="Enter service price"
                      min="0"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Duration (Minutes)</label>
                    <input
                      type="number"
                      placeholder="e.g. 60"
                      min="1"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button className="primary-button" type="submit">
                    {editServiceId
                      ? "Update Service"
                      : "+ Add Service"}
                  </button>

                  <button
                    className="cancel-button"
                    type="button"
                    onClick={resetServiceForm}
                  >
                    Clear
                  </button>
                </div>
              </form>
            </div>

            <div className="list-card">
              <div className="list-heading">
                <div>
                  <h3>Available Services</h3>
                  <p>{services.length} services available</p>
                </div>
              </div>

              {services.length === 0 ? (
                <div className="empty-state">
                  <span>✧</span>
                  <p>No services found. Add your first service.</p>
                </div>
              ) : (
                <div className="service-grid">
                  {services.map((service) => (
                    <div
                      className="service-card"
                      key={service.serviceId}
                    >
                      <div className="service-symbol">✿</div>

                      <h3>{service.serviceName}</h3>

                      <div className="service-price">
                        ₹{service.price}
                      </div>

                      <p>◷ {service.duration} minutes</p>

                      <div className="service-actions">
                        <button
                          className="edit-button"
                          onClick={() => editService(service)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => deleteService(service.serviceId)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* BOOKINGS */}
        {activePage === "bookings" && (
          <section>
            <div className="page-heading">
              <div>
                <span className="page-label">SALON MANAGEMENT</span>
                <h1>Booking Management</h1>
                <p>Schedule and manage customer appointments.</p>
              </div>

              <div className="heading-decoration">▣</div>
            </div>

            {/* BOOKING FORM */}
            <div className="form-card booking-form-card">
              <h3>
                {editBookingId
                  ? "✎ Update Booking"
                  : "+ Create New Booking"}
              </h3>

              <form onSubmit={handleBookingSubmit}>
                <div className="form-grid">

                  <div className="form-group">
                    <label>Select Customer</label>

                    <select
                      value={bookingCustomer}
                      onChange={(e) =>
                        setBookingCustomer(e.target.value)
                      }
                      required
                    >
                      <option value="">-- Choose Customer --</option>

                      {customers.map((customer) => (
                        <option
                          key={customer.customerId}
                          value={customer.customerName}
                        >
                          {customer.customerName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Select Service</label>

                    <select
                      value={bookingService}
                      onChange={(e) =>
                        setBookingService(e.target.value)
                      }
                      required
                    >
                      <option value="">-- Choose Service --</option>

                      {services.map((service) => (
                        <option
                          key={service.serviceId}
                          value={service.serviceName}
                        >
                          {service.serviceName} - ₹{service.price}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Booking Date</label>

                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) =>
                        setBookingDate(e.target.value)
                      }
                      min={today}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Booking Time</label>

                    <div className="form-group">
  <label>Booking Time</label>
  <input
    type="time"
    value={bookingTime}
    onChange={(e) => setBookingTime(e.target.value)}
    required
  />
</div>

                    <small className="input-hint">
                      Select your preferred appointment time.
                    </small>
                  </div>

                  <div className="form-group">
                    <label>Booking Status</label>

                    <select
                      value={bookingStatus}
                      onChange={(e) =>
                        setBookingStatus(e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                <div className="form-actions">
                  <button
                    className="primary-button"
                    type="submit"
                    disabled={
                      customers.length === 0 ||
                      services.length === 0
                    }
                  >
                    {editBookingId
                      ? "Update Booking"
                      : "+ Add Booking"}
                  </button>

                  <button
                    className="cancel-button"
                    type="button"
                    onClick={resetBookingForm}
                  >
                    Clear
                  </button>
                </div>

                {(customers.length === 0 || services.length === 0) && (
                  <p className="form-note">
                    Please add at least one customer and one service
                    before creating a booking.
                  </p>
                )}
              </form>
            </div>

            {/* BOOKING LIST */}
            <div className="list-card">
              <div className="list-heading">
                <div>
                  <h3>Booking List</h3>
                  <p>{bookings.length} appointments scheduled</p>
                </div>
              </div>

              {bookings.length === 0 ? (
                <div className="empty-state">
                  <span>▣</span>
                  <p>
                    No bookings available. Create your first appointment.
                  </p>
                </div>
              ) : (
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Booking ID</th>
                        <th>Customer</th>
                        <th>Service</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {bookings.map((booking) => (
                        <tr key={booking.bookingId}>
                          <td>#{booking.bookingId}</td>

                          <td>
                            <strong>{booking.customerName}</strong>
                          </td>

                          <td>{booking.serviceName}</td>

                          <td>{booking.bookingDate}</td>

                          <td>
                            <span className="booking-time">
                              ◷ {formatTime(booking.bookingTime)}
                            </span>
                          </td>

                          <td>
                            <span
                              className={`status ${booking.bookingStatus?.toLowerCase()}`}
                            >
                              {booking.bookingStatus}
                            </span>
                          </td>

                          <td className="action-cell">
                            <button
                              className="edit-button"
                              onClick={() => editBooking(booking)}
                            >
                              Edit
                            </button>

                            <button
                              className="delete-button"
                              onClick={() =>
                                deleteBooking(booking.bookingId)
                              }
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
            </div>
          </section>
        )}

        <footer className="footer">
          <p>
            © 2026 Trisha Beauty Center · Salon Management System
          </p>
          <span>Made with ♡</span>
        </footer>

      </main>
    </div>
  );
}

export default App;
