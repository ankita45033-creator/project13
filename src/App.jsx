import React from "react";

function App() {
  const student = {
    name: "Ankita Kumari",
    regNo: "2500080272",
    department: "Artificial Intelligence and Data Science",
  };

  const subjects = [
    { name: "Data Structures", attendance: 82 },
    { name: "Database Management Systems", attendance: 74 },
    { name: "Operating Systems", attendance: 58 },
  ];

  const getColor = (percentage) => {
    if (percentage > 75) return "bg-green-500";
    if (percentage >= 60) return "bg-yellow-400";
    return "bg-red-500";
  };

  const getStatus = (percentage) => {
    if (percentage > 75) return "Good";
    if (percentage >= 60) return "Warning";
    return "Low";
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Hero Section */}
      <div className="bg-blue-600 text-white p-10">
        <h1 className="text-3xl font-bold mb-2">
          Welcome, {student.name}
        </h1>
        <p className="text-sm">Register No: {student.regNo}</p>
        <p className="text-sm">{student.department}</p>
      </div>

      <div className="p-8">

        {/* Summary Section */}
        <div className="bg-white shadow-md rounded-xl p-6 mb-8 flex flex-wrap gap-6 justify-between">
          <div>
            <p className="text-gray-500 text-sm">Total Subjects</p>
            <p className="text-xl font-bold text-blue-600">
              {subjects.length}
            </p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Average Attendance</p>
            <p className="text-xl font-bold text-green-500">
              {Math.round(
                subjects.reduce((a, b) => a + b.attendance, 0) /
                  subjects.length
              )}
              %
            </p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Lowest Attendance</p>
            <p className="text-xl font-bold text-red-500">
              {Math.min(...subjects.map((s) => s.attendance))}%
            </p>
          </div>
        </div>

        {/* Subjects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {subjects.map((subject, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover:-translate-y-2 hover:shadow-xl transition"
            >

              {/* Subject Header */}
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-semibold text-gray-700">
                  {subject.name}
                </h2>

                <span
                  className={`text-white text-xs px-3 py-1 rounded-full ${getColor(
                    subject.attendance
                  )}`}
                >
                  {getStatus(subject.attendance)}
                </span>
              </div>

              {/* Percentage */}
              <p className="text-lg font-bold mb-2">
                {subject.attendance}%
              </p>

              {/* Progress */}
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className={`${getColor(subject.attendance)} h-4 rounded-full`}
                  style={{ width: `${subject.attendance}%` }}
                ></div>
              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default App;