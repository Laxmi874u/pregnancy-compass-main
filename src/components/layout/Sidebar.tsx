import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Home,
  Heart,
  FileText,
  MessageCircle,
  Brain,
  Baby,
  AlertTriangle,
  LogOut,
  Menu,
  X,
  User,
  ChevronRight,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const navItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/health', label: 'Health', icon: Heart },
  { path: '/results', label: 'Results', icon: FileText },
  { path: '/chatbot', label: 'Chatbot', icon: MessageCircle },
  { path: '/brain-tumor', label: 'Brain Tumor', icon: Brain },
  { path: '/fetal-health', label: 'Fetal Health', icon: Baby },
  { path: '/pregnancy-difficulty', label: 'Pregnancy Difficulty', icon: AlertTriangle },
];

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  const SidebarContent = () => (
    <div style={styles.sidebarContent}>
      {/* LOGO */}
      <div style={styles.logoBox}>
        <Link to="/" style={styles.logoLink}>
          <div style={styles.logoIcon}>
            <Heart color="#fff" />
          </div>
          {!isCollapsed && <span style={styles.logoText}>PregAI</span>}
        </Link>
      </div>

      {/* USER */}
      <div style={styles.userBox}>
        <div style={{ display: 'flex', flexDirection: isCollapsed ? 'column' : 'row', alignItems: 'center', gap: 12 }}>
          <div style={styles.avatar}>
            {user?.avatarUrl ? <img src={user.avatarUrl} alt="avatar" style={styles.avatarImg} /> : <User color="#fff" />}
          </div>
          {!isCollapsed && (
            <div>
              <div style={styles.userName}>{user?.name}</div>
              <div style={styles.userEmail}>{user?.email}</div>
            </div>
          )}
        </div>
      </div>

      {/* NAV */}
      <div style={styles.nav}>
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsMobileOpen(false)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 12px',
                borderRadius: 12,
                textDecoration: 'none',
                marginBottom: 6,
                background: active ? 'linear-gradient(135deg,#6366f1,#ec4899)' : 'transparent',
                color: active ? '#fff' : '#cbd5f5',
                cursor: 'pointer',
                transition: '0.2s',
              }}
            >
              <Icon size={20} />
              {!isCollapsed && <span style={{ flex: 1 }}>{item.label}</span>}
              {active && !isCollapsed && <ChevronRight size={16} />}
            </Link>
          );
        })}
      </div>

      {/* FOOTER */}
      <div style={styles.footer}>
        <button
          style={{ ...styles.footerBtn, justifyContent: isCollapsed ? 'center' : 'flex-start' }}
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          <Menu size={18} />
          {!isCollapsed && <span>Collapse</span>}
        </button>
        <button
          style={{ ...styles.footerBtn, justifyContent: isCollapsed ? 'center' : 'flex-start', color: '#ef4444' }}
          onClick={handleLogout}
        >
          <LogOut size={18} />
          {!isCollapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  const isDesktop = windowWidth >= 1024;

  return (
    <>
      {/* MOBILE HEADER */}
      {!isDesktop && (
        <div style={styles.mobileHeader}>
          <Link to="/" style={styles.logoLink}>
            <div style={styles.logoIcon}>
              <Heart color="#fff" size={18} />
            </div>
            <span style={styles.logoText}>PregAI</span>
          </Link>
          <button onClick={() => setIsMobileOpen(!isMobileOpen)} style={styles.iconBtn}>
            {isMobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      )}

      {/* OVERLAY */}
      {!isDesktop && isMobileOpen && <div style={styles.overlay} onClick={() => setIsMobileOpen(false)} />}

      {/* MOBILE SIDEBAR */}
      {!isDesktop && (
        <motion.aside
          initial={{ x: '-100%' }}
          animate={{ x: isMobileOpen ? 0 : '-100%' }}
          transition={{ type: 'spring', stiffness: 200, damping: 25 }}
          style={{ ...styles.sidebar, width: 280, top: 60 }}
        >
          <SidebarContent />
        </motion.aside>
      )}

      {/* DESKTOP SIDEBAR */}
      {isDesktop && (
        <motion.aside
          animate={{ width: isCollapsed ? 80 : 280 }}
          transition={{ type: 'spring', stiffness: 200, damping: 25 }}
          style={styles.sidebar}
        >
          <SidebarContent />
        </motion.aside>
      )}
    </>
  );
}

const styles: any = {
  sidebar: {
    position: 'fixed',
    top: 0,
    bottom: 0,
    left: 0,
    background: '#0f172a',
    color: '#fff',
    zIndex: 50,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  sidebarContent: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  logoBox: { padding: 16, borderBottom: '1px solid #1e293b' },
  logoLink: { display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: '#fff' },
  logoIcon: { width: 40, height: 40, borderRadius: 12, background: 'linear-gradient(135deg,#6366f1,#ec4899)', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  logoText: { fontSize: 20, fontWeight: 700 },
  userBox: { padding: 16, borderBottom: '1px solid #1e293b' },
  avatar: { width: 48, height: 48, borderRadius: '50%', background: 'linear-gradient(135deg,#6366f1,#ec4899)', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  avatarImg: { width: '100%', height: '100%', objectFit: 'cover' },
  userName: { fontWeight: 600 },
  userEmail: { fontSize: 12, color: '#94a3b8' },
  nav: { flex: 1, padding: 12 },
  footer: { padding: 12, borderTop: '1px solid #1e293b', display: 'flex', flexDirection: 'column', gap: 6 },
  footerBtn: { display: 'flex', alignItems: 'center', gap: 12, padding: 10, background: 'transparent', border: 'none', color: '#cbd5f5', cursor: 'pointer' },
  mobileHeader: { position: 'fixed', top: 0, left: 0, right: 0, height: 60, background: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', zIndex: 60 },
  iconBtn: { background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' },
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 40 },
};
