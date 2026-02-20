import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Heart,
  Brain,
  Baby,
  MessageCircle,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import heroImage from '@/assets/hero-pregnancy.jpg';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login, signup } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const result = isLogin
        ? await login(email, password)
        : await signup(email, password, name);

      if (result.error) {
        toast({
          title: 'Error',
          description: result.error,
          variant: 'destructive',
        });
      } else {
        toast({
          title: isLogin ? 'Welcome back!' : 'Account created!',
          description: 'Redirecting to dashboard...',
        });
        navigate('/');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    { icon: Brain, text: 'Brain Tumor Prediction' },
    { icon: Baby, text: 'Fetal Health Analysis' },
    { icon: MessageCircle, text: 'AI Pregnancy Chatbot' },
    { icon: Heart, text: 'Pregnancy Risk Assessment' },
  ];

  return (
    <div style={styles.container}>
      {/* LEFT PANEL */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          ...styles.left,
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div style={styles.overlay} />

        <div style={styles.leftContent}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h1 style={styles.brand}>PregAI</h1>
            <p style={styles.subtitle}>
              AI-Powered Pregnancy Health Prediction System
            </p>

            <div>
              {features.map((f, i) => (
                <motion.div
                  key={f.text}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  style={styles.featureCard}
                >
                  <div style={styles.featureIcon}>
                    <f.icon size={20} color="#fff" />
                  </div>
                  <span>{f.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* RIGHT PANEL */}
      <div style={styles.right}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={styles.card}
        >
          <div style={styles.header}>
            <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
            <p>
              {isLogin
                ? 'Sign in to access your health dashboard'
                : 'Start your pregnancy health journey'}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <div style={styles.group}>
                <label>Full Name</label>
                <div style={styles.inputBox}>
                  <User size={18} />
                  <input
                    style={styles.input}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                  />
                </div>
              </div>
            )}

            <div style={styles.group}>
              <label>Email Address</label>
              <div style={styles.inputBox}>
                <Mail size={18} />
                <input
                  style={styles.input}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div style={styles.group}>
              <label>Password</label>
              <div style={styles.inputBox}>
                <Lock size={18} />
                <input
                  style={styles.input}
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={styles.eyeBtn}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button style={styles.submitBtn} disabled={isLoading}>
              {isLoading
                ? isLogin
                  ? 'Signing in...'
                  : 'Creating account...'
                : isLogin
                ? 'Sign In'
                : 'Create Account'}
            </button>
          </form>

          <p style={styles.switchText}>
            {isLogin ? "Don't have an account?" : 'Already have an account?'}
            <span onClick={() => setIsLogin(!isLogin)} style={styles.switchBtn}>
              {isLogin ? ' Sign Up' : ' Sign In'}
            </span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

const styles: any = {
  container: { display: 'flex', minHeight: '100vh', fontFamily: 'Arial' },

  left: {
    width: '50%',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'relative',
    display: window.innerWidth >= 1024 ? 'block' : 'none',
  },
  overlay: {
    position: 'absolute',
    inset: 0,
    background:
      'linear-gradient(135deg, rgba(99,102,241,0.3), rgba(236,72,153,0.3))',
    backdropFilter: 'blur(4px)',
  },
  leftContent: {
    position: 'relative',
    zIndex: 2,
    padding: '60px',
    color: '#fff',
  },
  brand: { fontSize: '48px', fontWeight: 'bold' },
  subtitle: { fontSize: '20px', marginBottom: '30px' },

  featureCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    background: 'rgba(255,255,255,0.15)',
    padding: '12px',
    borderRadius: '12px',
    marginBottom: '10px',
  },
  featureIcon: {
    background: 'linear-gradient(135deg,#6366f1,#ec4899)',
    padding: '8px',
    borderRadius: '8px',
  },

  right: {
    width: '100%',
    background: '#f8fafc',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    background: '#fff',
    padding: '32px',
    borderRadius: '18px',
    width: '100%',
    maxWidth: '420px',
    boxShadow: '0 15px 40px rgba(0,0,0,0.12)',
  },
  header: { textAlign: 'center', marginBottom: '24px' },

  group: { marginBottom: '16px' },
  inputBox: { position: 'relative' },
  input: {
    width: '100%',
    height: '44px',
    padding: '0 40px',
    borderRadius: '8px',
    border: '1px solid #ccc',
  },
  eyeBtn: {
    position: 'absolute',
    right: '10px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
  },

  submitBtn: {
    width: '100%',
    height: '44px',
    background: 'linear-gradient(135deg,#6366f1,#ec4899)',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    fontSize: '16px',
    cursor: 'pointer',
  },

  switchText: { textAlign: 'center', marginTop: '16px' },
  switchBtn: { color: '#6366f1', fontWeight: 600, cursor: 'pointer' },
};
