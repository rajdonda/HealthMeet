import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { collection, getDocs, addDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [doctors, setDoctors] = useState([]);
  const [selected, setSelected] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    async function loadDoctors() {
      const snap = await getDocs(collection(db, "doctors"));
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setDoctors(list);
    }
    loadDoctors();
  }, []);

  async function bookAppointment() {
    if (!selected || !date || !time) return;

    await addDoc(collection(db, "appointments"), {
      user: auth.currentUser.uid,
      doctorId: selected.id,
      doctorName: selected.name,
      doctorImg: selected.img,
      date,
      time,
      createdAt: Date.now(),
    });

    setSelected(null);
    setDate("");
    setTime("");
    alert("Appointment booked");
  }

  function logout() {
    auth.signOut();
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <div style={{ padding: 20 }}>
      <button onClick={logout}>Logout</button>
      <h2>Doctors</h2>

      {!selected && (
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          {doctors.map((d) => (
            <div
              key={d.id}
              onClick={() => setSelected(d)}
              style={{
                border: "1px solid #ccc",
                padding: 10,
                width: 150,
                cursor: "pointer",
              }}
            >
              <img src={d.img} width="100%" />
              <h4>{d.name}</h4>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <div style={{ marginTop: 20 }}>
          <h3>Book with {selected.name}</h3>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{ display: "block", marginBottom: 10 }}
          />

          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            style={{ display: "block", marginBottom: 10 }}
          />

          <button onClick={bookAppointment}>Confirm Booking</button>
          <button onClick={() => setSelected(null)} style={{ marginLeft: 10 }}>
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
