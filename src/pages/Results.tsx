import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  FileText,
  Calendar,
  CheckCircle,
  AlertCircle,
  Clock,
} from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";

const statusBadgeStyle = (status) => ({
  padding: "6px 14px",
  borderRadius: "20px",
  fontSize: "13px",
  fontWeight: "600",
  background:
    status === "completed"
      ? "rgba(34,197,94,0.15)"
      : "rgba(234,179,8,0.15)",
  color: status === "completed" ? "#22c55e" : "#eab308",
});

const statusIcon = (status) => {
  if (status === "completed") return <CheckCircle color="#22c55e" />;
  if (status === "pending") return <Clock color="#eab308" />;
  return <AlertCircle color="#999" />;
};

export default function Results() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch results from API
  useEffect(() => {
    const fetchResults = async () => {
      try {
        setLoading(true);
        
        // You can replace this with your actual API endpoint
        // Example: const response = await fetch('/api/user/results');
        
        // For demonstration, using mock data that changes daily based on date
        const mockResults = generateDailyResults();
        
        // If using real API:
        // const data = await response.json();
        // setResults(data);
        
        setResults(mockResults);
        setError(null);
      } catch (err) {
        setError("Failed to load results. Please try again later.");
        console.error("Error fetching results:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, []); // Empty dependency array means this runs once when component mounts

  // Function to generate daily-changing mock data
  const generateDailyResults = () => {
    const today = new Date();
    const dayOfMonth = today.getDate();
    const month = today.getMonth();
    
    // This creates different results based on the current date
    // The results will change daily but remain consistent throughout the day
    const seed = dayOfMonth + month * 31;
    
    const resultTypes = [
      "Fetal Health Analysis",
      "Brain Tumor Screening",
      "Pregnancy Risk Assessment",
      "Weekly Health Check",
      "Blood Pressure Analysis",
      "Diabetes Screening",
      "Heart Rate Variability",
      "Nutrition Assessment"
    ];
    
    const statuses = ["completed", "pending"];
    const results_outcomes = ["Normal", "No Issues Detected", "Low Risk", "Needs Follow-up", "Excellent"];
    const details = [
      "All parameters within healthy range. Fetal heart rate: 140 bpm",
      "MRI analysis shows no abnormalities. All regions appear normal.",
      "Based on current health metrics, pregnancy is progressing normally.",
      "Scheduled checkup pending. Please complete the questionnaire.",
      "Blood pressure is within normal range. Continue healthy habits.",
      "Blood sugar levels are stable. Maintain current diet.",
      "Heart rate variability shows good recovery. Keep up the exercise.",
      "Nutritional deficiencies detected. Consider vitamin D supplementation."
    ];
    
    // Generate 4-6 results that change based on the date
    const numResults = 4 + (seed % 3); // 4 to 6 results
    const dynamicResults = [];
    
    for (let i = 0; i < numResults; i++) {
      const typeIndex = (seed + i) % resultTypes.length;
      const statusIndex = (seed + i * 2) % statuses.length;
      const resultIndex = (seed + i * 3) % results_outcomes.length;
      const detailIndex = (seed + i * 4) % details.length;
      
      // Generate dates within the last week that change based on the day
      const date = new Date();
      date.setDate(date.getDate() - (i + (seed % 5)));
      
      dynamicResults.push({
        id: i + 1,
        type: resultTypes[typeIndex],
        date: date.toISOString().split('T')[0],
        status: statuses[statusIndex],
        result: results_outcomes[resultIndex],
        details: details[detailIndex],
      });
    }
    
    return dynamicResults;
  };

  // Loading state
  if (loading) {
    return (
      <MainLayout>
        <div style={{ padding: "20px", maxWidth: "1100px", margin: "auto" }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ textAlign: "center", padding: "50px" }}
          >
            <div style={{ fontSize: "18px", color: "#777" }}>
              Loading your results...
            </div>
          </motion.div>
        </div>
      </MainLayout>
    );
  }

  // Error state
  if (error) {
    return (
      <MainLayout>
        <div style={{ padding: "20px", maxWidth: "1100px", margin: "auto" }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              textAlign: "center",
              padding: "50px",
              background: "rgba(239,68,68,0.1)",
              borderRadius: "12px",
            }}
          >
            <AlertCircle color="#ef4444" size={48} />
            <p style={{ color: "#ef4444", marginTop: "16px" }}>{error}</p>
          </motion.div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div style={{ padding: "20px", maxWidth: "1100px", margin: "auto" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 style={{ fontSize: "32px", fontWeight: "700" }}>Results</h1>
          <p style={{ color: "#777", marginTop: "5px" }}>
            View your prediction and analysis results
          </p>
          <p style={{ color: "#ec4899", fontSize: "14px", marginTop: "5px" }}>
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </motion.div>

        {/* Results Cards */}
        <div style={{ marginTop: "30px", display: "flex", flexDirection: "column", gap: "20px" }}>
          {results.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
            >
              <div
                style={{
                  background: "rgba(255,255,255,0.9)",
                  borderRadius: "18px",
                  padding: "24px",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
                  transition: "0.3s",
                }}
              >
                <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
                  {/* Left */}
                  <div style={{ display: "flex", gap: "16px", flex: 1 }}>
                    <div
                      style={{
                        width: "52px",
                        height: "52px",
                        borderRadius: "14px",
                        background: "linear-gradient(135deg,#ec4899,#f43f5e)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <FileText color="#fff" size={26} />
                    </div>

                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                        <h3 style={{ fontSize: "18px", fontWeight: "600" }}>
                          {item.type}
                        </h3>
                        <span style={statusBadgeStyle(item.status)}>
                          {item.status.toUpperCase()}
                        </span>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          fontSize: "14px",
                          color: "#666",
                          marginTop: "6px",
                        }}
                      >
                        <Calendar size={16} />
                        {new Date(item.date).toDateString()}
                      </div>

                      <p style={{ marginTop: "10px", color: "#555" }}>
                        {item.details}
                      </p>
                    </div>
                  </div>

                  {/* Right */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                    }}
                  >
                    {statusIcon(item.status)}
                    <div>
                      <p style={{ fontSize: "13px", color: "#777" }}>Result</p>
                      <p style={{ fontWeight: "700" }}>{item.result}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Show message if no results */}
        {results.length === 0 && (
          <div style={{ textAlign: "center", padding: "40px", color: "#777" }}>
            No results available at the moment.
          </div>
        )}
      </div>
    </MainLayout>
  );
}