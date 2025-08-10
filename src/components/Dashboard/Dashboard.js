import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import AddUrlForm from "../UrlForm/AddUrlForm.js";

const Dashboard = () => {
  const [urls, setUrls] = useState([]);
  const [error, setError] = useState(null);

  const refreshUrls = async () => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch("http://localhost:8080/sl/analytics", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        throw new Error("Error while fetching urls");
      }
      const data = await response.json();
      setUrls(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleRedirect = async (shortCode) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`http://localhost:8080/sl/${shortCode}`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    if (!response.ok) {
      // obsłuż błąd
      alert("Błąd przy przekierowaniu");
      return;
    }

    const data = await response.json();
    window.location.href = data.url;
  }

  const handleLogout = () => {
  localStorage.removeItem('token');
  window.location.href = '/login';
  };

  useEffect(() => {
    refreshUrls();
  }, []);

  if (error) {
    return <div className="error-message">Error: {error}</div>;
  }

return (
  <div className="dashboard-container" style={{ position: "relative" }}>
    <button
      className="logout-button"
      onClick={() => handleLogout()}
    >
      Logout
    </button>

    <h1>Your Short Links</h1>
    <AddUrlForm onAdd={refreshUrls} />
    <table className="dashboard-table">
      <thead>
        <tr>
          <th>Original Url</th>
          <th>Short Code</th>
          <th>Click Count</th>
        </tr>
      </thead>
      <tbody>
        {urls.map(({ originalUrl, shortCode, clickCount }) => (
          <tr key={shortCode}>
            <td>{originalUrl}</td>
            <td>
              <button
                className="button-link"
                onClick={() => handleRedirect(shortCode)}
              >
                {shortCode}
              </button>
            </td>
            <td>{clickCount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

};

export default Dashboard;
