// Supply Chain Intelligence Platform - Main App Component

import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Box, AppBar, Toolbar, Typography, IconButton, Badge } from '@mui/material';
import { Notifications, Menu as MenuIcon } from '@mui/icons-material';

// Components
import Dashboard from './pages/Dashboard';
import Suppliers from './pages/Suppliers';
import Shipments from './pages/Shipments';
import RiskAlerts from './pages/RiskAlerts';
import Analytics from './pages/Analytics';
import Sidebar from './components/Sidebar';
import NotificationPanel from './components/NotificationPanel';

// Services
import websocketService from './services/websocket';
import { RiskAlert } from './types';

// Theme configuration
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
      light: '#42a5f5',
      dark: '#1565c0',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 500,
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          borderRadius: 8,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 6,
        },
      },
    },
  },
});

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [notifications, setNotifications] = useState<RiskAlert[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    // Initialize WebSocket connection
    websocketService.connect();

    // Listen for real-time risk alerts
    websocketService.onRiskAlert((alert: RiskAlert) => {
      setNotifications(prev => [alert, ...prev]);
      setUnreadCount(prev => prev + 1);
      
      // Show browser notification if permission granted
      if (Notification.permission === 'granted') {
        new Notification(`New Risk Alert: ${alert.title}`, {
          body: alert.description,
          icon: '/favicon.ico',
        });
      }
    });

    // Request notification permission
    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }

    // Cleanup on unmount
    return () => {
      websocketService.disconnect();
    };
  }, []);

  const handleDrawerToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleNotificationToggle = () => {
    setNotificationOpen(!notificationOpen);
    if (!notificationOpen) {
      setUnreadCount(0); // Mark as read when opened
    }
  };

  const handleNotificationClose = () => {
    setNotificationOpen(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ display: 'flex', minHeight: '100vh' }}>
          {/* Top App Bar */}
          <AppBar
            position="fixed"
            sx={{
              zIndex: (theme) => theme.zIndex.drawer + 1,
              backgroundColor: '#1976d2',
            }}
          >
            <Toolbar>
              <IconButton
                color="inherit"
                aria-label="toggle drawer"
                onClick={handleDrawerToggle}
                edge="start"
                sx={{ mr: 2 }}
              >
                <MenuIcon />
              </IconButton>
              
              <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
                Supply Chain Intelligence Platform
              </Typography>

              <IconButton
                color="inherit"
                onClick={handleNotificationToggle}
                sx={{ mr: 1 }}
              >
                <Badge badgeContent={unreadCount} color="error">
                  <Notifications />
                </Badge>
              </IconButton>
            </Toolbar>
          </AppBar>

          {/* Sidebar Navigation */}
          <Sidebar open={sidebarOpen} onToggle={handleDrawerToggle} />

          {/* Main Content Area */}
          <Box
            component="main"
            sx={{
              flexGrow: 1,
              p: 3,
              mt: 8,
              ml: sidebarOpen ? 0 : 0,
              transition: theme.transitions.create(['margin'], {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.leavingScreen,
              }),
            }}
          >
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/suppliers" element={<Suppliers />} />
              <Route path="/shipments" element={<Shipments />} />
              <Route path="/risk-alerts" element={<RiskAlerts />} />
              <Route path="/analytics" element={<Analytics />} />
            </Routes>
          </Box>

          {/* Notification Panel */}
          <NotificationPanel
            open={notificationOpen}
            onClose={handleNotificationClose}
            notifications={notifications}
          />
        </Box>
      </Router>
    </ThemeProvider>
  );
};

export default App;
