import React from "react";

const AttendanceDashboard = () => {
  const student = {
    name: "Sai Krishna",
    regNo: "22CS101",
    department: "Computer Science Engineering",
  };

  const subjects = [
    { name: "Mathematics", attendance: 82 },
    { name: "Data Structures", attendance: 74 },
    { name: "Operating Systems", attendance: 55 },
    { name: "DBMS", attendance: 90 },
    { name: "Computer Networks", attendance: 65 },
  ];

  const getCardStyle = (percent) => {
    if (percent > 75)
      return "bg-gradient-to-r from-green-400 to-green-500 text-white";
    if (percent >= 60)
      return "bg-gradient-to-r from-yellow-400 to-yellow-500 text-white";
    return "bg-gradient-to-r from-red-400 to-red-500 text-white";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-8">
      
      {/* Navbar */}
      <div className="backdrop-blur-md bg-white/40 border border-white/30 p-6 rounded-2xl shadow-xl mb-10">
        <h1 className="text-3xl font-bold text-indigo-700 mb-2">
          Student Attendance Dashboard
        </h1>
        <div className="text-gray-700 text-lg space-y-1">
          <p><span className="font-semibold">Name:</span> {student.name}</p>
          <p><span className="font-semibold">Register No:</span> {student.regNo}</p>
          <p><span className="font-semibold">Department:</span> {student.department}</p>
        </div>
      </div>

      {/* Subject Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {subjects.map((sub, index) => (
          <div
            key={index}
            className={`p-6 rounded-2xl shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-2xl ${getCardStyle(sub.attendance)}`}
          >
            <h2 className="text-xl font-semibold mb-4">
              {sub.name}
            </h2>

            <div className="flex justify-between items-center">
              <span className="text-lg font-medium">Attendance</span>
              <span className="text-2xl font-bold">
                {sub.attendance}%
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default AttendanceDashboard;