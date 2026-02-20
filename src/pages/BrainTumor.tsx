import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Brain, Upload, Loader2, CheckCircle, AlertCircle, Info,
  Activity, Calendar, Heart, AlertTriangle, Shield
} from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import { brainTumorApi, type PatientData, type BrainTumorResult } from "@/Pages/api";

const headingColor = "#B2270E";
const primaryBtn = "#8B1E14";

export default function BrainTumor() {
  const [formData, setFormData] = useState<PatientData>({
    age: "",
    pregnancyWeek: "",
    bloodPressure: "",
    headacheFrequency: "",
    visionChanges: "",
    nausea: "", // Keeping this in state but removing from UI
    previousConditions: "",
  });

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<BrainTumorResult | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'form' | 'result'>('form');

  const handleChange = (key: keyof PatientData, value: string) => {
    setFormData((p) => ({ ...p, [key]: value }));
    setError(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setUploadedImage(imageUrl);
      setError(null);
    }
  };

  const handleAnalyze = async () => {
    // Validate form
    if (!uploadedImage) {
      setError("Please upload an MRI or CT scan image");
      return;
    }

    // Validate required fields
    const requiredFields = ['age', 'pregnancyWeek', 'bloodPressure'];
    for (const field of requiredFields) {
      if (!formData[field as keyof PatientData]) {
        setError(`Please fill in ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`);
        return;
      }
    }

    setIsAnalyzing(true);
    setResult(null);
    setError(null);
    setActiveTab('result');

    try {
      // Get the file from input
      const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
      const file = fileInput.files?.[0];
      
      if (!file) {
        throw new Error('No image file selected');
      }

      // Call API
      const prediction = await brainTumorApi.predict(file, formData);
      setResult(prediction);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed. Please try again.');
      console.error('Analysis error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetForm = () => {
    setFormData({
      age: "",
      pregnancyWeek: "",
      bloodPressure: "",
      headacheFrequency: "",
      visionChanges: "",
      nausea: "",
      previousConditions: "",
    });
    setUploadedImage(null);
    setResult(null);
    setError(null);
    setActiveTab('form');
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    border: "2px solid #e0e0e0",
    borderRadius: "8px",
    outline: "none",
    fontSize: "14px",
    transition: "border-color 0.2s",
  };

  const labelStyle = {
    fontWeight: 600,
    marginBottom: "8px",
    display: "block",
    color: "#333",
  };

  return (
    <MainLayout>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ textAlign: "center", marginBottom: "40px" }}
        >
          <h1 style={{ 
            fontSize: "2.5rem", 
            color: headingColor,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px"
          }}>
            <Brain size={40} />
            Brain Tumor Prediction
          </h1>
          <p style={{ fontSize: "1.1rem", color: "#666" }}>
            AI-powered analysis for pregnant women using MRI/CT scans
          </p>
        </motion.div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          <button
            onClick={() => setActiveTab('form')}
            style={{
              padding: "10px 20px",
              background: activeTab === 'form' ? headingColor : "#f0f0f0",
              color: activeTab === 'form' ? "white" : "#333",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: 600
            }}
          >
            Patient Information
          </button>
          <button
            onClick={() => setActiveTab('result')}
            style={{
              padding: "10px 20px",
              background: activeTab === 'result' ? headingColor : "#f0f0f0",
              color: activeTab === 'result' ? "white" : "#333",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: 600
            }}
            disabled={!result}
          >
            Analysis Results
          </button>
        </div>

        {/* Main Content */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px" }}>
          {/* Left Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{ 
              background: "white",
              borderRadius: "16px",
              padding: "30px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
            }}
          >
            <h2 style={{ color: headingColor, marginBottom: "20px" }}>
              Patient Information
            </h2>

            <div style={{ display: "grid", gap: "20px" }}>
              {/* Basic Info */}
              <div>
                <label style={labelStyle}>
                  <Activity size={16} style={{ marginRight: "5px" }} />
                  Age
                </label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => handleChange("age", e.target.value)}
                  style={inputStyle}
                  placeholder="Enter age"
                />
              </div>

              <div>
                <label style={labelStyle}>
                  <Calendar size={16} style={{ marginRight: "5px" }} />
                  Pregnancy Week
                </label>
                <input
                  type="number"
                  value={formData.pregnancyWeek}
                  onChange={(e) => handleChange("pregnancyWeek", e.target.value)}
                  style={inputStyle}
                  placeholder="Enter pregnancy week"
                  min="1"
                  max="42"
                />
              </div>

              <div>
                <label style={labelStyle}>
                  <Heart size={16} style={{ marginRight: "5px" }} />
                  Blood Pressure
                </label>
                <input
                  type="text"
                  value={formData.bloodPressure}
                  onChange={(e) => handleChange("bloodPressure", e.target.value)}
                  style={inputStyle}
                  placeholder="e.g., 120/80"
                />
              </div>

              {/* Relevant Dropdowns - Nausea removed */}
              {[
                ["Headache Frequency", "headacheFrequency", ["None", "Occasional", "Frequent", "Constant"]],
                ["Vision Changes", "visionChanges", ["None", "Blurred", "Double Vision", "Light Sensitivity"]],
                ["Previous Neurological Conditions", "previousConditions", ["None", "Seizures", "Head Trauma", "Brain Surgery", "Family History"]],
              ].map(([label, key, options]) => (
                <div key={key}>
                  <label style={labelStyle}>{label}</label>
                  <select
                    value={formData[key as keyof PatientData]}
                    onChange={(e) => handleChange(key as keyof PatientData, e.target.value)}
                    style={inputStyle}
                  >
                    <option value="">Select</option>
                    {options.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              ))}

              {/* Image Upload */}
              <div>
                <label style={labelStyle}>
                  <Upload size={16} style={{ marginRight: "5px" }} />
                  Upload MRI / CT Scan
                </label>
                <div
                  style={{
                    border: "2px dashed #ccc",
                    borderRadius: "8px",
                    padding: "20px",
                    textAlign: "center",
                    cursor: "pointer",
                    background: uploadedImage ? "#f9f9f9" : "white"
                  }}
                  onClick={() => document.getElementById('image-upload')?.click()}
                >
                  {uploadedImage ? (
                    <img
                      src={uploadedImage}
                      alt="Uploaded scan"
                      style={{ maxWidth: "100%", maxHeight: "200px", borderRadius: "8px" }}
                    />
                  ) : (
                    <>
                      <Upload size={40} color="#999" />
                      <p style={{ color: "#666", marginTop: "10px" }}>
                        Click to upload or drag and drop
                      </p>
                      <p style={{ color: "#999", fontSize: "12px" }}>
                        Supported: JPG, PNG, DICOM (Max 10MB)
                      </p>
                    </>
                  )}
                  <input
                    id="image-upload"
                    type="file"
                    accept="image/*,.dcm"
                    onChange={handleImageUpload}
                    style={{ display: "none" }}
                  />
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div style={{
                  padding: "10px",
                  background: "#fee",
                  color: "#c00",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px"
                }}>
                  <AlertCircle size={20} />
                  {error}
                </div>
              )}

              {/* Analyze Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                style={{
                  width: "100%",
                  padding: "15px",
                  background: primaryBtn,
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  fontSize: "16px",
                  fontWeight: 600,
                  cursor: isAnalyzing ? "not-allowed" : "pointer",
                  opacity: isAnalyzing ? 0.7 : 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px"
                }}
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Brain size={20} />
                    Analyze Data
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column - Results */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{ 
              background: "white",
              borderRadius: "16px",
              padding: "30px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
            }}
          >
            <h2 style={{ color: headingColor, marginBottom: "20px" }}>
              Analysis Results
            </h2>

            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Prediction Status */}
                  <div style={{
                    padding: "20px",
                    background: result.has_tumor ? "#fff3f3" : "#f0fff0",
                    borderRadius: "12px",
                    marginBottom: "20px",
                    border: `2px solid ${result.has_tumor ? "#ff6b6b" : "#4caf50"}`
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                      {result.has_tumor ? (
                        <AlertTriangle size={30} color="#ff6b6b" />
                      ) : (
                        <CheckCircle size={30} color="#4caf50" />
                      )}
                      <h3 style={{ 
                        color: result.has_tumor ? "#c00" : "#2e7d32",
                        margin: 0,
                        fontSize: "1.5rem"
                      }}>
                        {result.prediction}
                      </h3>
                    </div>
                    <p style={{ fontSize: "1.1rem", marginBottom: "10px" }}>
                      Confidence: <strong>{result.confidence}%</strong>
                    </p>
                    {result.has_tumor && (
                      <p style={{ color: "#666" }}>
                        Tumor Type: <strong>{result.tumor_type}</strong>
                      </p>
                    )}
                  </div>

                  {/* Pregnancy Risk */}
                  <div style={{
                    padding: "20px",
                    background: "#f5f5f5",
                    borderRadius: "12px",
                    marginBottom: "20px"
                  }}>
                    <h4 style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "15px" }}>
                      <Shield size={20} color={headingColor} />
                      Pregnancy Risk Assessment
                    </h4>
                    <div style={{
                      display: "inline-block",
                      padding: "5px 15px",
                      borderRadius: "20px",
                      background: 
                        result.pregnancy_risk.level === 'High' ? '#ff6b6b' :
                        result.pregnancy_risk.level === 'Moderate' ? '#ffd93d' :
                        '#4caf50',
                      color: result.pregnancy_risk.level === 'Moderate' ? '#333' : 'white',
                      fontWeight: 600,
                      marginBottom: "10px"
                    }}>
                      {result.pregnancy_risk.level} Risk
                    </div>
                    <ul style={{ marginTop: "10px", paddingLeft: "20px" }}>
                      {result.pregnancy_risk.factors.map((factor, i) => (
                        <li key={i} style={{ marginBottom: "5px", color: "#666" }}>
                          {factor}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Recommendations */}
                  <div style={{
                    padding: "20px",
                    background: "#f5f5f5",
                    borderRadius: "12px"
                  }}>
                    <h4 style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "15px" }}>
                      <Info size={20} color={headingColor} />
                      Recommendations
                    </h4>
                    <ul style={{ paddingLeft: "20px" }}>
                      {result.recommendations.map((rec, i) => (
                        <li key={i} style={{ marginBottom: "10px", color: "#666" }}>
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Disclaimer */}
                  <p style={{
                    marginTop: "20px",
                    fontSize: "12px",
                    color: "#999",
                    fontStyle: "italic"
                  }}>
                    {result.disclaimer}
                  </p>

                  {/* Reset Button */}
                  <button
                    onClick={resetForm}
                    style={{
                      marginTop: "20px",
                      padding: "10px 20px",
                      background: "#f0f0f0",
                      border: "none",
                      borderRadius: "8px",
                      cursor: "pointer",
                      width: "100%"
                    }}
                  >
                    New Analysis
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{
                    height: "400px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#999",
                    textAlign: "center"
                  }}
                >
                  <Brain size={60} color="#ddd" />
                  <p style={{ marginTop: "20px", fontSize: "1.1rem" }}>
                    Fill the form and upload an image<br />
                    to see AI analysis results
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </MainLayout>
  );
}