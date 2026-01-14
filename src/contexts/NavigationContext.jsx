import { createContext, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const NavigationContext = createContext(null);

export const NavigationProvider = ({ children }) => {
  const navigate = useNavigate();
  const [pendingNavigation, setPendingNavigation] = useState(null);
  const [pendingBlocker, setPendingBlocker] = useState(null);
  const [isNavigating, setIsNavigating] = useState(false);

  const delayedNavigate = (to, options = {}) => {
    setIsNavigating(true);
    setPendingNavigation({ to, options });
  };

  const completePendingNavigation = () => {
    if (pendingNavigation) {
      navigate(pendingNavigation.to, pendingNavigation.options);
      setPendingNavigation(null);
    }
  };

  const resetNavigation = () => {
    setIsNavigating(false);
  };

  return (
    <NavigationContext.Provider 
      value={{ 
        delayedNavigate, 
        completePendingNavigation, 
        resetNavigation,
        isNavigating,
        setIsNavigating,
        pendingNavigation,
        pendingBlocker,
        setPendingBlocker
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
};

export const useDelayedNavigate = () => {
  const context = useContext(NavigationContext);
  if (!context) throw new Error('useDelayedNavigate must be used within NavigationProvider');
  return context.delayedNavigate;
};

export default NavigationContext;