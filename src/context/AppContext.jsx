import React, { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [alert, setAlert] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [loading, setLoading] = useState(false);

  // Handle window resize
  const handleResize = useCallback(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  // Set up event listener for window resize
  React.useEffect(() => {
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [handleResize]);

  // Show alert message
  const showAlert = useCallback((message, severity = 'info', duration = 6000) => {
    setAlert({ message, severity });
    if (duration > 0) {
      setTimeout(() => setAlert(null), duration);
    }
  }, []);

  // Toggle drawer
  const toggleDrawer = useCallback((open) => {
    setDrawerOpen(prev => open !== undefined ? open : !prev);
  }, []);

  // Set loading state
  const setLoadingState = useCallback((isLoading) => {
    setLoading(isLoading);
  }, []);

  // Context value
  const value = {
    alert,
    drawerOpen,
    isMobile,
    loading,
    showAlert,
    toggleDrawer,
    setLoading: setLoadingState
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export default AppContext;