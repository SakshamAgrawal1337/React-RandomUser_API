
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [user, setUser] = useState(null); // keeping your variable name
  const [loading, setLoading] = useState(true);

  const url =
    "https://api.freeapi.app/api/v1/public/randomusers?page=1&limit=10";

  const fetchUser = async () => {
    try {
      const res = await fetch(url);
      const data = await res.json();
      console.log(data);

      // API returns array here
      setUser(data?.data?.data || []);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Heading */}
        <h1 className="text-3xl font-bold text-center text-white mb-8">
          Random Users
        </h1>

        {/* Loading */}
        {loading && (
          <p className="text-center text-gray-400">Loading users...</p>
        )}

        {/* Users Grid */}
        {!loading && user && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            
            {user.map((u) => (
              <div
                key={u.login.uuid}
                className="bg-gray-900/70 backdrop-blur-lg border border-gray-700 rounded-2xl p-5 shadow-lg hover:shadow-blue-500/20 hover:scale-105 transition duration-300"
              >
                
                <img
                  src={u?.picture?.large}
                  alt="user"
                  className="w-20 h-20 rounded-full mx-auto border-4 border-blue-500"
                />

              
                <h2 className="text-lg font-bold text-center mt-3 text-white">
                  {u?.name?.first} {u?.name?.last}
                </h2>

              
                <p className="text-sm text-gray-400 text-center">
                  {u?.email}
                </p>

               
                <div className="mt-3 text-sm text-gray-300 text-center space-y-1">
                  <p>📍 {u?.location?.city}, {u?.location?.country}</p>
                  <p>🎂 Age: {u?.dob?.age}</p>
                  <p>📞 {u?.phone}</p>
                  <p>🌍 {u?.nat}</p>
                </div>

              </div>
            ))}

          </div>
        )}
      </div>
    </div>
  );
}

export default App;