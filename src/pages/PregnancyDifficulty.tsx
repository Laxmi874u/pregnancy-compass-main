import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import MainLayout from '@/components/layout/MainLayout';
import axios from "axios";

const cardStyle = {
  background: "white",
  borderRadius: "16px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
  padding: "20px",
  marginBottom: "20px",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #ddd",
  marginTop: "5px",
  marginBottom: "15px",
  fontSize: "16px",
};

const buttonStyle = {
  width: "100%",
  padding: "16px",
  background: "linear-gradient(180deg, #9b1c1c, #7a1414)",
  color: "white",
  border: "none",
  borderRadius: "12px",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer",
  marginTop: "20px",
  boxShadow: "0 6px 15px rgba(155, 28, 28, 0.4)",
  transition: "all 0.3s ease",
};

const containerStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "30px",
  padding: "20px",
};

const sectionTitle = {
  fontSize: "28px",
  fontWeight: "bold",
  marginBottom: "10px",
  textAlign: "center",
};

interface RiskData {
  age: string;
  systolicBP: string;
  diastolicBP: string;
  bloodSugar: string;
  bodyTemp: string;
  heartRate: string;
}

interface RiskFactor {
  factor: string;
  severity: string;
}

interface PredictionResult {
  status: string;
  risk_level: string;
  risk_score: number;
  confidence: string;
  risk_factors?: RiskFactor[];
  warnings?: string[];
  detailed_analysis?: Record<string, string>;
  recommendations?: string[];
  preventive_measures?: string[];
  next_steps?: string[];
  timestamp: string;
  feature_values?: Record<string, string>;
}

const initialData: RiskData = {
  age: '',
  systolicBP: '',
  diastolicBP: '',
  bloodSugar: '',
  bodyTemp: '98.6',
  heartRate: '',
};

export default function PregnancyDifficulty() {
  const [formData, setFormData] = useState<RiskData>(initialData);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [backendStatus, setBackendStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [error, setError] = useState<string | null>(null);

  // Check backend status on component mount
  useEffect(() => {
    checkBackendStatus();
    const interval = setInterval(checkBackendStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  const checkBackendStatus = async () => {
    try {
      await axios.get("http://localhost:5000/api/predict/pregnancy-health-check", {
        timeout: 3000
      });
      setBackendStatus('online');
      setError(null);
    } catch (error) {
      setBackendStatus('offline');
    }
  };

  const handleInputChange = (field: keyof RiskData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAnalyze = async () => {
    if (backendStatus === 'offline') {
      alert("❌ Backend server is offline. Please start the Flask server on port 5000.");
      return;
    }

    // Validate required fields
    if (!formData.age || !formData.systolicBP || !formData.diastolicBP || 
        !formData.bloodSugar || !formData.heartRate) {
      alert("Please fill in all required fields");
      return;
    }

    setIsAnalyzing(true);
    setResult(null);
    setError(null);

    try {
      const payload = {
        age: Number(formData.age),
        blood_pressure_systolic: Number(formData.systolicBP),
        blood_pressure_diastolic: Number(formData.diastolicBP),
        blood_sugar: Number(formData.bloodSugar),
        body_temperature: Number(formData.bodyTemp),
        heart_rate: Number(formData.heartRate),
      };

      console.log("📤 Sending data:", payload);

      const response = await axios.post(
        "http://localhost:5000/api/predict/pregnancy-risk",
        payload,
        {
          headers: {
            'Content-Type': 'application/json',
          },
          timeout: 5000
        }
      );

      console.log("📥 Response:", response.data);
      setResult(response.data);

    } catch (error: any) {
      console.error("❌ Analysis error:", error);
      setError(error.message || "Something went wrong");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetForm = () => {
    setFormData(initialData);
    setResult(null);
    setError(null);
  };

  // Get severity color
  const getSeverityColor = (severity: string) => {
    switch(severity?.toLowerCase()) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  // Risk level color
  const getRiskColor = (level: string) => {
    switch(level?.toLowerCase()) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  return (
    <MainLayout>
      <div style={{ background: "#f4f6ff", minHeight: "100vh", padding: "30px" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 style={sectionTitle}>🤰 Advanced Pregnancy Risk Assessment</h1>
          
          <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <div style={{
              display: "inline-block",
              padding: "8px 16px",
              borderRadius: "20px",
              background: backendStatus === 'online' ? '#10b981' : '#ef4444',
              color: "white",
              fontWeight: "bold"
            }}>
              {backendStatus === 'online' ? '✅ Backend Online' : '❌ Backend Offline'}
            </div>
          </div>
        </motion.div>

        <div style={containerStyle}>
          {/* Left Panel - Input Form */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div style={cardStyle}>
              <h2 style={{ color: "#1e40af", marginBottom: "20px" }}>📋 Health Assessment</h2>

              <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "500" }}>Age (Years) *</label>
                <input 
                  style={inputStyle}
                  type="number" 
                  min="15" max="50"
                  placeholder="Enter age between 15-50"
                  value={formData.age}
                  onChange={(e) => handleInputChange('age', e.target.value)}
                />
              </div>

              <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "500" }}>Systolic BP (mmHg) *</label>
                <input 
                  style={inputStyle}
                  type="number" 
                  min="90" max="180"
                  placeholder="90-180 mmHg"
                  value={formData.systolicBP}
                  onChange={(e) => handleInputChange('systolicBP', e.target.value)}
                />
              </div>

              <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "500" }}>Diastolic BP (mmHg) *</label>
                <input 
                  style={inputStyle}
                  type="number" 
                  min="60" max="120"
                  placeholder="60-120 mmHg"
                  value={formData.diastolicBP}
                  onChange={(e) => handleInputChange('diastolicBP', e.target.value)}
                />
              </div>

              <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "500" }}>Blood Sugar (mg/dL) *</label>
                <input 
                  style={inputStyle}
                  type="number" 
                  min="70" max="200"
                  placeholder="70-200 mg/dL"
                  value={formData.bloodSugar}
                  onChange={(e) => handleInputChange('bloodSugar', e.target.value)}
                />
              </div>

              <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "500" }}>Heart Rate (bpm) *</label>
                <input 
                  style={inputStyle}
                  type="number" 
                  min="60" max="140"
                  placeholder="60-140 bpm"
                  value={formData.heartRate}
                  onChange={(e) => handleInputChange('heartRate', e.target.value)}
                />
              </div>

              <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "500" }}>Body Temperature (°F)</label>
                <input 
                  style={inputStyle}
                  type="number" 
                  step="0.1"
                  min="97.0" max="100.0"
                  placeholder="Normal: 98.6°F"
                  value={formData.bodyTemp}
                  onChange={(e) => handleInputChange('bodyTemp', e.target.value)}
                />
              </div>

              <button
                style={buttonStyle}
                onClick={handleAnalyze}
                disabled={isAnalyzing || backendStatus === 'offline'}
              >
                {isAnalyzing ? "🔍 Analyzing..." : "🚀 Analyze Pregnancy Risk"}
              </button>

              {result && (
                <button
                  onClick={resetForm}
                  style={{
                    ...buttonStyle,
                    background: "#6b7280",
                    marginTop: "10px",
                    boxShadow: "none"
                  }}
                >
                  New Analysis
                </button>
              )}
            </div>
          </motion.div>

          {/* Right Panel - Results */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            {error ? (
              <div style={{ ...cardStyle, background: "#fee2e2", textAlign: "center" }}>
                <h3 style={{ color: "#dc2626" }}>❌ Error</h3>
                <p>{error}</p>
              </div>
            ) : result ? (
              <div>
                {/* Risk Level Card */}
                <div style={{
                  ...cardStyle,
                  border: `2px solid ${getRiskColor(result.risk_level)}`
                }}>
                  <h2 style={{ textAlign: "center", color: getRiskColor(result.risk_level) }}>
                    {result.risk_level || 'Unknown'} Risk Level
                  </h2>
                  
                  <div style={{ textAlign: "center", margin: "20px 0" }}>
                    <div style={{
                      width: "120px",
                      height: "120px",
                      borderRadius: "50%",
                      background: `conic-gradient(${getRiskColor(result.risk_level)} ${result.risk_score || 0}%, #e5e7eb 0%)`,
                      margin: "0 auto",
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}>
                      <div style={{
                        position: "absolute",
                        width: "90px",
                        height: "90px",
                        borderRadius: "50%",
                        background: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexDirection: "column"
                      }}>
                        <span style={{ fontSize: "24px", fontWeight: "bold", color: getRiskColor(result.risk_level) }}>
                          {result.risk_score || 0}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recommendations Card */}
                <div style={cardStyle}>
                  <h3 style={{ color: "#1e40af", marginBottom: "15px" }}>💡 Recommendations</h3>
                  <ul style={{ paddingLeft: "20px" }}>
                    {(result.recommendations || ["No recommendations"]).map((rec, i) => (
                      <li key={i} style={{ marginBottom: "10px" }}>{rec}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div style={{
                ...cardStyle,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: "400px",
                background: "linear-gradient(135deg, #f8fafc, #e2e8f0)"
              }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{
                    width: "80px",
                    height: "80px",
                    background: "linear-gradient(135deg, #9b1c1c20, #7a141420)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 20px",
                    fontSize: "32px"
                  }}>🤰</div>
                  <p style={{ fontSize: "18px", color: "#1e293b" }}>
                    Fill the form to see results
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        <div style={{ textAlign: "center", marginTop: "30px", color: "#6b7280", fontSize: "14px" }}>
          <p>⚠️ This tool provides risk assessment only. Always consult with healthcare professionals.</p>
        </div>
      </div>
    </MainLayout>
  );
}