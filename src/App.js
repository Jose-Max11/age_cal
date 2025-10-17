import React, { useState } from "react";

function calculateAgeFromDOB(dobStr) {
  if (!dobStr) return null;
  const birth = new Date(dobStr + "T00:00:00"); // ensure no timezone shift
  const now = new Date();

  if (isNaN(birth.getTime())) return { error: "Invalid date" };
  if (birth > now) return { error: "Birth date is in the future" };

  let years = now.getFullYear() - birth.getFullYear();
  let months = now.getMonth() - birth.getMonth();
  let days = now.getDate() - birth.getDate();

  // If days negative, borrow from previous month
  if (days < 0) {
    // number of days in the previous month relative to 'now'
    const prevMonthLastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }

  // If months negative, borrow from years
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  // total days lived (optional)
  const msPerDay = 24 * 60 * 60 * 1000;
  const totalDays = Math.floor((now - birth) / msPerDay);

  return { years, months, days, totalDays };
}

export default function App() {
  const [dob, setDob] = useState("");
  const [result, setResult] = useState(null);

  const onCalculate = () => {
    const res = calculateAgeFromDOB(dob);
    setResult(res);
  };

  const onClear = () => {
    setDob("");
    setResult(null);
  };

  return (
    <div style={{
      maxWidth: 540,
      margin: "3rem auto",
      padding: "2rem",
      borderRadius: 12,
      boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
      background: "#fff",
      textAlign: "center",
      fontFamily: "Arial, sans-serif"
    }}>
      <h1>Age Calculator</h1>
      <p>Enter your date of birth and press Calculate.</p>

      <div style={{ margin: "1rem 0" }}>
        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          max={new Date().toISOString().split("T")[0]}
          style={{ padding: "0.5rem", fontSize: "1rem" }}
        />
      </div>

      <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginBottom: "1rem" }}>
        <button onClick={onCalculate} style={{ padding: "0.6rem 1rem", cursor: "pointer" }}>
          Calculate
        </button>
        <button onClick={onClear} style={{ padding: "0.6rem 1rem", cursor: "pointer" }}>
          Clear
        </button>
      </div>

      <div style={{ marginTop: "1rem" }}>
        {result === null && <small>No result yet</small>}
        {result && result.error && <div style={{ color: "red" }}>{result.error}</div>}
        {result && !result.error && (
          <div>
            <h2 style={{ margin: "0.5rem 0" }}>
              {result.years} years, {result.months} months, {result.days} days
            </h2>
            <p style={{ margin: 0 }}>Total days lived: {result.totalDays}</p>
          </div>
        )}
      </div>

      <footer style={{ marginTop: "1.5rem", color: "#666", fontSize: "0.9rem" }}>
        <div>Simple age calculator — handles borrowing days/months correctly.</div>
      </footer>
    </div>
  );
}
