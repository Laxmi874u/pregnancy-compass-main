import { ReactNode, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from './Sidebar';
import { useAuth } from '@/contexts/AuthContext';

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/auth');
    }
  }, [user, isLoading, navigate]);

  if (isLoading) {
    return (
      <div style={styles.loaderContainer}>
        <div style={styles.spinner}></div>
        <p style={styles.loadingText}>Loading dashboard...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div style={styles.layout}>
      <Sidebar />

      <motion.main
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={styles.main}
      >
        {children}
      </motion.main>
    </div>
  );
}

const styles: any = {
  layout: {
    minHeight: '100vh',
    backgroundColor: '#f6f7fb',
    display: 'flex',
  },
  main: {
    marginLeft: '280px',
    padding: '30px',
    width: '100%',
  },
  loaderContainer: {
    minHeight: '100vh',
    backgroundColor: '#f6f7fb',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spinner: {
    width: '48px',
    height: '48px',
    border: '5px solid #ddd',
    borderTop: '5px solid #6a5af9',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  loadingText: {
    marginTop: '14px',
    color: '#555',
    fontSize: '15px',
  },
};
