import React from "react";

const Card = () => {
  const students = [
    {
      name: "Manish Shriwas",
      roll: "101",
      address: "Gorakhpur, Uttar Pradesh",
    },
    {
      name: "Aarav Verma",
      roll: "102",
      address: "Lucknow, Uttar Pradesh",
    },
    {
      name: "Riya Singh",
      roll: "103",
      address: "Varanasi, Uttar Pradesh",
    },
    {
      name: "Kunal Yadav",
      roll: "104",
      address: "Kanpur, Uttar Pradesh",
    },
    {
      name: "Priya Sharma",
      roll: "105",
      address: "Delhi",
    },
    {
      name: "Rohan Sharma",
      roll: "105",
      address: "Delhi",
    },
  ];

  return (
    <div className="flex flex-wrap gap-6 p-6 bg-gray-100">
      {students.map((ele, idx) => (
        <div
          key={idx}
          className="
            w-64 
            bg-white 
            rounded-2xl 
            shadow-lg 
            border 
            border-gray-300 
            p-6 
            transition 
            transform 
            hover:scale-105 
            hover:shadow-2xl 
            hover:border-blue-500
          "
        >
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-4 rounded-xl text-white mb-4 shadow-md text-center">
            <h2 className="text-xl font-bold">{ele.name}</h2>
          </div>

          <p className="text-gray-800 mb-2">
            <strong className="text-blue-600">Roll:</strong> {ele.roll}
          </p>

          <p className="text-gray-800">
            <strong className="text-blue-600">Address:</strong> {ele.address}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Card;
