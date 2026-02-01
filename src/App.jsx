import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Registration from './pages/Registration';
import Attendance from './pages/Attendance';
import Reports from './pages/Reports';
import './index.css';

function App() {
  // Mock Database - This will be replaced by your Python API later
  const [students, setStudents] = useState([
    { id: 1, name: "John Doe", roll: "101", class: "CS-A", status: "Present" },
    { id: 2, name: "Jane Smith", roll: "102", class: "CS-A", status: "Absent" }
  ]);

  const addStudent = (newStudent) => {
    setStudents([...students, { ...newStudent, id: students.length + 1 }]);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard students={students} />} />
        <Route path="/registration" element={<Registration onRegister={addStudent} />} />
        <Route path="/attendance" element={<Attendance students={students} />} />
        <Route path="/reports" element={<Reports students={students} />} />
      </Routes>
    </Router>
  );
}
export default App;