import React, { useEffect, useState } from 'react';

function App() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    // التأكد من طلب الرابط الصحيح
    fetch('http://127.0.0.1:5000/api/students')
      .then(res => res.json())
      .then(data => {
        console.log("Data received:", data); // لرؤية البيانات في الـ Console
        setStudents(data);
      })
      .catch(err => console.error("Error:", err));
  }, []);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
      <h1>قائمة طلاب Palstart 🚀</h1>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {students.length > 0 ? (
          students.map((student, index) => (
            <div key={index} style={{
              background: '#f0f0f0',
              padding: '10px 20px',
              margin: '5px',
              borderRadius: '8px',
              width: '200px'
            }}>
              <strong>{student.name}</strong> - {student.grade}
            </div>
          ))
        ) : (
          <p>جاري تحميل البيانات من الكلاود...</p>
        )}
      </div>
    </div>
  );
}

export default App;