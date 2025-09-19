import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../services/api";

const LevelSelection = ({ onSelectLevel }) => {
  const [levels, setLevels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLevels = async () => {
      try {
        const response = await api.get("/levels");
        setLevels(response.data.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching levels:", error);
        setLoading(false);
      }
    };

    fetchLevels();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cerulean"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-swiss-coffee px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-red-damask mb-4">
            Select Your Abacus Level
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Click the level you want to start
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {levels.map((level, index) => (
            <motion.div
              key={level.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{
                scale: 1.03,
                boxShadow:
                  "0 10px 25px -5px rgba(213, 101, 79, 0.5), 0 10px 10px -5px rgba(13, 148, 200, 0.4)",
              }}
              whileTap={{ scale: 0.98 }}
              className="bg-white hover:bg-blue-300 rounded-xl shadow-lg overflow-hidden cursor-pointer border border-gray-100"
              onClick={() => onSelectLevel(level)}
            >
              <div className="h-2 bg-gradient-to-r from-red-damask to-turmeric"></div>
              <div className="p-6">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-cerulean bg-opacity-10 text-cerulean text-2xl font-bold mb-4">
                  {index + 1}
                </div>
                <h2 className="text-xl font-semibold text-gray-800 mb-3">
                  {level.name}
                </h2>
                <p className="text-gray-600 mb-4">{level.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-cerulean font-medium">
                    Start Learning
                  </span>
                  <svg
                    className="w-5 h-5 text-cerulean"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 5l7 7-7 7"
                    ></path>
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {levels.length === 0 && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-5xl mb-4">🧮</div>
            <h3 className="text-xl font-medium text-gray-700 mb-2">
              No levels available
            </h3>
            <p className="text-gray-500">
              Check back later for new learning levels.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default LevelSelection;

// import React, { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import api from "../services/api";

// const LevelSelection = ({ onSelectLevel }) => {
//   const [levels, setLevels] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchLevels = async () => {
//       try {
//         const response = await api.get("/levels");
//         setLevels(response.data.data);
//         setLoading(false);
//       } catch (error) {
//         console.error("Error fetching levels:", error);
//         setLoading(false);
//       }
//     };

//     fetchLevels();
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         Loading levels...
//       </div>
//     );
//   }

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <h1 className="text-3xl font-bold text-center mb-8">
//         Select Your Abacus Level
//       </h1>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {levels.map((level, index) => (
//           <motion.div
//             key={level.id}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: index * 0.1 }}
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer"
//             onClick={() => onSelectLevel(level)}
//           >
//             <div className="p-6">
//               <h2 className="text-xl font-semibold mb-2">{level.name}</h2>
//               <p className="text-gray-600">{level.description}</p>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default LevelSelection;
