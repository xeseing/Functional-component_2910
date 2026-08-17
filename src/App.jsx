import './App.css'

const students = [
  { id: 1, name: 'Aman', marks: 85, course: 'BCA', attendance: 92 },
  { id: 2, name: 'Riya', marks: 45, course: 'BCA', attendance: 78 },
  { id: 3, name: 'Karan', marks: 72, course: 'BBA', attendance: 55 },
  { id: 4, name: 'Neha', marks: 30, course: 'BCA', attendance: 95 },
  { id: 5, name: 'Arjun', marks: 92, course: 'BBA', attendance: 40 },
  { id: 6, name: 'Sonia', marks: 55, course: 'BCA', attendance: 65 },
]

function calculateFinalStatus(marks, attendance) {
  if (marks <= 50) {
    return 'Fail'
  }

  if (attendance <= 60) {
    return 'Attendance Shortage'
  }

  return 'Pass'
}

function getStatusClass(status) {
  return status.toLowerCase().replace(' ', '-')
}

function App() {
  return (
    <main className="page-shell">
      <section className="result-card">
        <div className="card-heading">
          <p className="eyebrow">Academic Records</p>
          <h1>Student Result Table</h1>
          <p className="subtitle">
            Final status is calculated from each student&apos;s marks and attendance.
          </p>
        </div>

        <div className="table-wrapper">
          <table>
            <caption className="visually-hidden">
              Student marks, attendance, and final status
            </caption>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Course</th>
                <th scope="col">Marks</th>
                <th scope="col">Attendance</th>
                <th scope="col">Final Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => {
                const status = calculateFinalStatus(
                  student.marks,
                  student.attendance,
                )

                return (
                  <tr key={student.id}>
                    <td className="student-name">{student.name}</td>
                    <td>{student.course}</td>
                    <td>{student.marks}</td>
                    <td>{student.attendance}%</td>
                    <td>
                      <span className={`status ${getStatusClass(status)}`}>
                        {status}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="rules" aria-label="Status rules">
          <span><strong>Pass:</strong> Marks &gt; 50 and attendance &gt; 60%</span>
          <span><strong>Shortage:</strong> Marks &gt; 50 and attendance ≤ 60%</span>
          <span><strong>Fail:</strong> Marks ≤ 50</span>
        </div>
      </section>
    </main>
  )
}

export default App
