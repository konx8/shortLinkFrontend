import React, { useState } from "react";
import "./AddUrlForm.css";

const AddUrlForm = ({ onAdd }) => {
  const [url, setUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (customCode) {
      if (customCode.length < 4) {
        setError("Abbreviation must be at least 4 characters long");
        return setLoading(false);
      }
      if (customCode.length > 20) {
        setError("Abbreviation must be at most 20 characters long");
        return setLoading(false);
      }
      if (!/^[a-zA-Z0-9-_]+$/.test(customCode)) {
        setError("Abbreviation can contain only letters, digits, '-' and '_'");
        return setLoading(false);
      }
    }

    setLoading(true);

    const token = localStorage.getItem("token");

    const body = { url };
    if (customCode.trim() !== "") {
      body.customCode = customCode.trim();
    }

    try {
      const response = await fetch("http://localhost:8080/sl/shorten", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw new Error("Błąd przy dodawaniu URL");
      }

      const newShortUrl = await response.json();
      onAdd(newShortUrl);
      setUrl("");
      setCustomCode("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-url-form">
      <input
        type="url"
        placeholder="Please enter the original URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Custom shortcut (optional)"
        value={customCode}
        onChange={(e) => setCustomCode(e.target.value)}
      />
      <button type="submit" disabled={loading}>
        {loading ? "Adding..." : "Add URL"}
      </button>
      {error && <p className="error-message">{error}</p>}
    </form>
  );
};

export default AddUrlForm;
