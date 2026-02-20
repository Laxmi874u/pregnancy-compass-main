import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  Brain,
  Baby,
  MessageCircle,
  AlertTriangle,
  ArrowRight,
  Heart,
  Activity,
  Shield,
  TrendingUp,
} from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';

// HERO IMAGES
import hero1 from '@/assets/hero-pregnancy.jpg';
import hero2 from '@/assets/brain-scan.jpg';
import hero3 from '@/assets/hero-pregnancy.jpg';
import hero4 from '@/assets/brain-scan.jpg';

const heroImages = [hero1, hero2, hero3, hero4];

const features = [
  {
    icon: Baby,
    title: 'Fetal Health Analysis',
    description:
      'Comprehensive fetal health assessment using cardiotocography data',
    path: '/fetal-health',
    gradient: 'linear-gradient(135deg,#14b8a6,#06b6d4)',
  },
  {
    icon: Brain,
    title: 'Brain Tumor Prediction',
    description:
      'AI-powered analysis to detect potential brain abnormalities during pregnancy',
    path: '/brain-tumor',
    gradient: 'linear-gradient(135deg,#f43f5e,#ec4899)',
  },
  {
    icon: MessageCircle,
    title: 'AI Pregnancy Chatbot',
    description:
      'Get instant answers to your pregnancy questions from our AI assistant',
    path: '/chatbot',
    gradient: 'linear-gradient(135deg,#f59e0b,#f97316)',
  },
  {
    icon: AlertTriangle,
    title: 'Pregnancy Difficulty',
    description:
      'Predict and assess potential pregnancy complications and risks',
    path: '/pregnancy-difficulty',
    gradient: 'linear-gradient(135deg,#8b5cf6,#a78bfa)',
  },
];

const stats = [
  { icon: Heart, label: 'Predictions Made', value: '10,000+' },
  { icon: Activity, label: 'Accuracy Rate', value: '95%' },
  { icon: Shield, label: 'Data Secured', value: '100%' },
  { icon: TrendingUp, label: 'Happy Users', value: '5,000+' },
];

export default function Index() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <MainLayout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>

        {/* HERO SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{
            position: 'relative',
            borderRadius: 24,
            overflow: 'hidden',
            height: 420,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {/* BACKGROUND SLIDER */}
          <AnimatePresence>
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `url(${heroImages[current]})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
          </AnimatePresence>

          {/* DARK OVERLAY */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to right, rgba(0,0,0,0.75), rgba(0,0,0,0.4))',
            }}
          />

          {/* CONTENT */}
          <div style={{ position: 'relative', padding: 32, maxWidth: 720 }}>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              style={{
                fontSize: '2.7rem',
                fontWeight: 800,
                marginBottom: 16,
                color: '#fff',
              }}
            >
              Welcome to <span style={{ color: '#f43f5e' }}>PregAI</span>
            </motion.h1>

            {/* ✅ SIMPLE TEXT (NO BOX) */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              style={{
                fontSize: '1.15rem',
                lineHeight: 1.7,
                marginBottom: 26,
                color: '#f1f5f9',
                maxWidth: 620,
              }}
            >
              Your AI-powered companion for pregnancy health prediction and
              monitoring. Get accurate insights about your health and your
              baby's wellbeing.
            </motion.p>

            {/* BUTTONS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}
            >
              <Link
                to="/chatbot"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '12px 26px',
                  borderRadius: 16,
                  background: 'linear-gradient(135deg,#f59e0b,#f97316)',
                  color: '#fff',
                  fontWeight: 600,
                  textDecoration: 'none',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                }}
              >
                <MessageCircle size={20} /> Start Chat
              </Link>

              <Link
                to="/health"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '12px 26px',
                  borderRadius: 16,
                  background: 'rgba(255,255,255,0.9)',
                  color: '#000',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                View Health Dashboard <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* STATS */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))',
            gap: 16,
          }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10, scale: 1.03 }}
              style={{
                background: 'rgba(255,255,255,.9)',
                borderRadius: 18,
                padding: 24,
                textAlign: 'center',
              }}
            >
              <s.icon size={28} />
              <div style={{ fontSize: 22, fontWeight: 700, color: '#B2270E' }}>
                {s.value}
              </div>
              <div style={{ fontSize: 14, color: '#000' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* FEATURES */}
        <div>
          <h2 style={{ fontSize: 28, fontWeight: 700, color: '#B2270E' }}>
            Our Services
          </h2>
          <p style={{ color: '#000', marginBottom: 24 }}>
            Explore our AI-powered health prediction tools
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2,1fr)',
              gap: 16,
            }}
          >
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -12 }}
              >
                <Link to={f.path} style={{ textDecoration: 'none' }}>
                  <div
                    style={{
                      background: 'rgba(255,255,255,.9)',
                      borderRadius: 18,
                      padding: 24,
                    }}
                  >
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 16,
                        background: f.gradient,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: 16,
                      }}
                    >
                      <f.icon size={26} />
                    </div>

                    <div
                      style={{
                        fontSize: 20,
                        fontWeight: 700,
                        color: '#B2270E',
                        marginBottom: 8,
                      }}
                    >
                      {f.title}
                    </div>

                    <div style={{ fontSize: 15, color: '#000' }}>
                      {f.description}
                    </div>

                    <div
                      style={{
                        marginTop: 12,
                        color: '#f43f5e',
                        fontWeight: 600,
                      }}
                    >
                      Learn More →
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
