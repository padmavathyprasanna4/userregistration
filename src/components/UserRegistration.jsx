// components/UserRegistration.jsx
import React, { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUser, clearUsers, removeUser } from "../actions/UserActions";

function isValidEmail(email) {
  // simple validation for mini project
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

function formatTime(iso) {
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

export default function UserRegistration() {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.users);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  const nameOk = useMemo(() => name.trim().length >= 2, [name]);
  const emailOk = useMemo(() => isValidEmail(email), [email]);

  const ageNumber = useMemo(() => {
    if (age === "") return "";
    const n = Number(age);
    return Number.isNaN(n) ? "" : n;
  }, [age]);

  const ageOk = useMemo(() => {
    if (ageNumber === "") return true; // optional
    return ageNumber >= 1 && ageNumber <= 120;
  }, [ageNumber]);

  const canSubmit = nameOk && emailOk && ageOk;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;

    dispatch(addUser({ name, email, age: ageNumber }));
    setName("");
    setEmail("");
    setAge("");
  };

  return (
    <div style={styles.page}>
      <h1 style={{ marginBottom: 6 }}>User Registration (Redux)</h1>
      <p style={{ marginTop: 0, opacity: 0.8 }}>
        Register users and manage them globally in Redux state.
      </p>

      <div style={styles.grid}>
        {/* Form */}
        <div style={styles.card}>
          <h2 style={styles.h2}>Register User</h2>

          <form onSubmit={handleSubmit} style={{ display: "grid", gap: 10 }}>
            <div>
              <label style={styles.label}>Name</label>
              <input
                style={styles.input}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Ali Ahmad"
              />
              {!nameOk && name.length > 0 && (
                <div style={styles.error}>Name must be at least 2 characters.</div>
              )}
            </div>

            <div>
              <label style={styles.label}>Email</label>
              <input
                style={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g., ali@email.com"
              />
              {email.length > 0 && !emailOk && (
                <div style={styles.error}>Please enter a valid email.</div>
              )}
            </div>

            <div>
              <label style={styles.label}>Age (optional)</label>
              <input
                style={styles.input}
                type="number"
                min="1"
                max="120"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="e.g., 20"
              />
              {!ageOk && (
                <div style={styles.error}>Age must be between 1 and 120.</div>
              )}
            </div>

            <button style={styles.btn} type="submit" disabled={!canSubmit}>
              Add User
            </button>
          </form>
        </div>

        {/* User List */}
        <div style={styles.card}>
          <div style={styles.listHeader}>
            <h2 style={styles.h2}>Registered Users</h2>
            <button
              style={{ ...styles.btn, background: "#222", color: "white" }}
              onClick={() => dispatch(clearUsers())}
              disabled={users.length === 0}
              title={users.length === 0 ? "No users to clear" : "Clear all users"}
            >
              Clear
            </button>
          </div>

          {users.length === 0 ? (
            <p style={{ opacity: 0.75 }}>No users yet.</p>
          ) : (
            <div style={{ display: "grid", gap: 10 }}>
              {users.map((u) => (
                <div key={u.id} style={styles.userRow}>
                  <div style={{ flex: 1 }}>
                    <div style={styles.userName}>{u.name}</div>
                    <div style={styles.meta}>
                      {u.email}
                      {u.age !== "" && u.age !== null && u.age !== undefined
                        ? ` • Age: ${u.age}`
                        : ""}
                    </div>
                    <div style={styles.meta}>Created: {formatTime(u.createdAt)}</div>
                  </div>

                  <button
                    style={{ ...styles.btn, background: "#f3f3f3" }}
                    onClick={() => dispatch(removeUser(u.id))}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
    padding: 20,
    maxWidth: 980,
    margin: "0 auto",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 16,
    alignItems: "start",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: 12,
    padding: 16,
    background: "white",
    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
  },
  h2: { marginTop: 0, marginBottom: 12 },
  label: { display: "block", fontSize: 13, opacity: 0.75, marginBottom: 6 },
  input: {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 10,
    border: "1px solid #ddd",
    outline: "none",
  },
  btn: {
    padding: "10px 12px",
    borderRadius: 10,
    border: "1px solid #ddd",
    cursor: "pointer",
    background: "white",
  },
  listHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  userRow: {
    display: "flex",
    gap: 10,
    alignItems: "center",
    border: "1px solid #eee",
    borderRadius: 10,
    padding: 12,
  },
  userName: { fontWeight: 800 },
  meta: { fontSize: 12, opacity: 0.75, marginTop: 4 },
  error: { marginTop: 6, fontSize: 12, color: "#b00020" },
};
