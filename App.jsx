import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const students = [
    { id: 1, name: "Ravi", dob: "29-11" },
    { id: 2, name: "Sneha", dob: "15-08" },
    { id: 3, name: "Amit", dob: "10-02" },
    { id: 4, name: "Meghana", dob: "29-11" }
  ];

  const [todayBirthdays, setTodayBirthdays] = useState([]);

  const getToday = () => {
    const d = new Date();
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    return `${day}-${month}`;
  };

  const checkBirthdays = () => {
    const today = getToday();
    const result = students.filter((s) => s.dob === today);
    setTodayBirthdays(result);

    if (result.length > 0) {
      let names = result.map((s) => s.name).join(", ");
      alert("🎉 Today is birthday of: " + names);
    } else {
      alert("No student birthdays today.");
    }
  };

  useEffect(() => {
    checkBirthdays();
  }, []);

  return (
    <div className="app">
      <h1>Student Birthday Reminder</h1>

      <button className="btn" onClick={checkBirthdays}>
        Check Today's Birthdays
      </button>

      <h2>Student List</h2>
      <table className="student-table">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>DOB</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.dob}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Today's Birthdays</h2>
      {todayBirthdays.length === 0 ? (
        <p>No birthdays today</p>
      ) : (
        <ul>
          {todayBirthdays.map((s) => (
            <li key={s.id}>🎂 {s.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
