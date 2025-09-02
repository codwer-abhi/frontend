"use client";
import { useEffect, useState } from "react";

interface Registration {
  _id: string;
  name: string;
  email: string;
  phone: string;
  domain: string;
  userId: string;
  status: string;
  registeredAt: string;
  completedAt: string;
  score: number;
}

const dateDisplayOptions: Intl.DateTimeFormatOptions = {
  day: 'numeric',   // 12
  month: 'long',    // June
  year: 'numeric',  // 2024
  hour: 'numeric',  // 9
  minute: '2-digit', // 00 (important for consistent formatting)
  hour12: true      // PM/AM
};

// Helper function to format the date string
const formatDateTime = (isoDateString: string | undefined): string => {
  // 1. Extract individual components
  const year = new Date(isoDateString || '').getFullYear(); // 2024
  const monthIndex = new Date(isoDateString || '').getMonth(); // 0-11 (June is 5)
  const day = new Date(isoDateString || '').getDate(); // 12
  const hours = new Date(isoDateString || '').getHours(); // 0-23 (9 PM is 21)
  const minutes = new Date(isoDateString || '').getMinutes(); // 0-59 (00)

  // 2. Convert month index to name
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const monthName = monthNames[monthIndex]; // "June"

  // 3. Convert 24-hour to 12-hour format and determine AM/PM
  let displayHours = hours % 12;
  displayHours = displayHours === 0 ? 12 : displayHours; // Convert 0 (midnight) to 12
  const ampm = hours >= 12 ? 'PM' : 'AM'; // Determine AM/PM

  // 4. Format minutes to ensure two digits
  const displayMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`; // "00"

  // 5. Build the string
  let formattedString = `${day} ${monthName}, ${year} at ${displayHours}`;

  // Conditionally add minutes if they are not 00, or always add if preferred
  // For "9 PM" instead of "9:00 PM", only add minutes if they are not 00
  if (minutes !== 0) {
      formattedString += `:${displayMinutes}`;
  }
  formattedString += ` ${ampm}`;

  return formattedString;
};

const RegistrationsPage = () => {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    fetch(`/api/citregistrations`).then(res => res.json()).then(data => {console.log(data); setRegistrations(data.registrations)});

    setLoading(false);
  }, []);

  return (
    <div className="container mx-auto p-6 bg-white rounded-lg shadow-xl font-sans">
      <h1 className="text-2xl font-extrabold text-center text-primary mb-8">CIT Test Registrations</h1>
      {loading && (
        <div className="flex justify-center items-center my-8">
          <span className="loading loading-spinner loading-lg text-primary"></span>
          <p className="ml-4 text-lg text-info">Loading registrations...</p>
        </div>
      )}
      {error && (
        <div className="alert alert-error my-8 shadow-lg">
          <span>Error: {error}</span>
        </div>
      )}
      <div className="overflow-x-auto rounded-lg shadow-lg">
        <table className="table w-full bg-white">
          <thead>
            <tr className="bg-gray-200 text-zinc-700">
              {/* // uncoment when backend is ready */}
              {/* <th className="px-4 py-3 text-left">Name</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Phone</th>
              <th className="px-4 py-3 text-left">Domain</th> */}
              <th className="px-4 py-3 text-left">User ID</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Score</th>
              <th className="px-4 py-3 text-left">Registered At</th>
              <th className="px-4 py-3 text-left">Completed at</th>
            </tr>
          </thead>
          <tbody>
            {registrations.length === 0 && !loading ? (
              <tr>
                <td colSpan={6} className="text-center py-8 text-gray-400">
                  No registrations found.
                </td>
              </tr>
            ) : (
              registrations.map((r, idx) => (
                <tr key={r._id} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  {/* // uncoment when backend is ready */}
                  {/* 
                  <td className="px-4 py-3">{r.name}</td>
                  <td className="px-4 py-3">{r.email}</td>
                  <td className="px-4 py-3">{r.phone}</td>
                  <td className="px-4 py-3">{r.domain}</td>
                  */}
                  <td className="px-4 py-3">{r.userId}</td>
                  <td className="px-4 py-3">{r.status}</td>
                  <td className="px-4 py-3">{r.score ? r.score : '-'}</td>
                  <td className="px-4 py-3">{r.registeredAt ? formatDateTime(r.registeredAt) : '-'}</td>
                  <td className="px-4 py-3">{r.completedAt ? formatDateTime(r.completedAt) : '-'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RegistrationsPage;