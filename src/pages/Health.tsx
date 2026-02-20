import { motion } from "framer-motion";
import {
  Heart,
  Activity,
  Thermometer,
  Droplets,
  Scale,
  Calendar,
} from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";

const healthMetrics = [
  { icon: Heart, label: "Heart Rate", value: "72", unit: "bpm", progress: 72 },
  { icon: Activity, label: "Blood Pressure", value: "120/80", unit: "mmHg", progress: 80 },
  { icon: Thermometer, label: "Temperature", value: "98.6", unit: "°F", progress: 65 },
  { icon: Droplets, label: "Blood Sugar", value: "95", unit: "mg/dL", progress: 55 },
  { icon: Scale, label: "Weight", value: "65", unit: "kg", progress: 70 },
  { icon: Calendar, label: "Pregnancy Week", value: "24", unit: "weeks", progress: 60 },
];

const tips = [
  "Stay hydrated - drink at least 8 glasses of water daily",
  "Take prenatal vitamins as recommended by your doctor",
  "Get regular exercise - 30 minutes of walking is beneficial",
  "Maintain a balanced diet rich in iron and folic acid",
  "Get adequate rest - aim for 7-9 hours of sleep",
];

export default function Health() {
  return (
    <MainLayout>
      <div style={{ padding: "20px" }}>
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "8px" }}>
            Health Dashboard
          </h1>
          <p style={{ color: "#666" }}>
            Monitor your pregnancy health metrics
          </p>
        </motion.div>

        {/* METRICS GRID */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          {healthMetrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                style={{
                  background: "rgba(255,255,255,0.75)",
                  borderRadius: "16px",
                  padding: "20px",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "15px",
                  }}
                >
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "12px",
                      background:
                        "linear-gradient(135deg,#ec4899,#f43f5e)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                    }}
                  >
                    <Icon size={22} />
                  </div>

                  <span
                    style={{
                      padding: "4px 10px",
                      background: "#e6f7ee",
                      color: "#16a34a",
                      borderRadius: "999px",
                      fontSize: "12px",
                      fontWeight: "600",
                    }}
                  >
                    normal
                  </span>
                </div>

                <h2 style={{ fontSize: "28px", fontWeight: "700" }}>
                  {metric.value}
                  <span style={{ fontSize: "16px", color: "#777", marginLeft: "4px" }}>
                    {metric.unit}
                  </span>
                </h2>

                <p style={{ color: "#666", marginBottom: "10px" }}>
                  {metric.label}
                </p>

                {/* PROGRESS BAR */}
                <div
                  style={{
                    height: "8px",
                    background: "#eee",
                    borderRadius: "999px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${metric.progress}%`,
                      height: "100%",
                      background:
                        "linear-gradient(135deg,#ec4899,#f43f5e)",
                      transition: "width 0.5s ease",
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* HEALTH TIPS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{
            marginTop: "40px",
            background: "rgba(255,255,255,0.8)",
            borderRadius: "16px",
            padding: "20px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
          }}
        >
          <h2 style={{ fontSize: "22px", fontWeight: "700", marginBottom: "6px" }}>
            Daily Health Tips
          </h2>
          <p style={{ color: "#666", marginBottom: "20px" }}>
            Recommendations for a healthy pregnancy
          </p>

          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {tips.map((tip, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                style={{
                  display: "flex",
                  gap: "12px",
                  padding: "12px",
                  background: "#f5f5f5",
                  borderRadius: "12px",
                  marginBottom: "10px",
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    background:
                      "linear-gradient(135deg,#6366f1,#8b5cf6)",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "12px",
                    fontWeight: "700",
                  }}
                >
                  {index + 1}
                </div>
                <span>{tip}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </MainLayout>
  );
}
