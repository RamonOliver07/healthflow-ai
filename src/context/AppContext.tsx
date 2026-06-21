import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { User, Patient, Notification } from '../types';
import { mockUsers, mockPatients, mockNotifications } from '../data/mockData';

interface AppContextType {
  currentUser: User | null;
  isAuthenticated: boolean;
  currentPatient: Patient | null;
  notifications: Notification[];
  darkMode: boolean;
  sidebarOpen: boolean;
  currentPage: string;
  login: (email: string, password: string, role: string) => boolean;
  logout: () => void;
  setCurrentPatient: (patient: Patient | null) => void;
  setDarkMode: (mode: boolean) => void;
  setSidebarOpen: (open: boolean) => void;
  setCurrentPage: (page: string) => void;
  addNotification: (notification: Notification) => void;
  markNotificationRead: (id: string) => void;
  patients: Patient[];
  updatePatientStatus: (patientId: string, status: Patient['status']) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPatient, setCurrentPatient] = useState<Patient | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [patients, setPatients] = useState<Patient[]>(mockPatients);

  const login = (email: string, _password: string, role: string): boolean => {
    const user = mockUsers.find(u => u.email === email || u.role === role);
    if (user) {
      setCurrentUser({ ...user, role: role as User['role'] });
      setIsAuthenticated(true);
      return true;
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      name: email.split('@')[0],
      email,
      role: role as User['role'],
    };
    setCurrentUser(newUser);
    setIsAuthenticated(true);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    setCurrentPatient(null);
    setCurrentPage('dashboard');
  };

  const addNotification = (notification: Notification) => {
    setNotifications(prev => [notification, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const updatePatientStatus = (patientId: string, status: Patient['status']) => {
    setPatients(prev =>
      prev.map(p => p.id === patientId ? { ...p, status } : p)
    );
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      isAuthenticated,
      currentPatient,
      notifications,
      darkMode,
      sidebarOpen,
      currentPage,
      login,
      logout,
      setCurrentPatient,
      setDarkMode,
      setSidebarOpen,
      setCurrentPage,
      addNotification,
      markNotificationRead,
      patients,
      updatePatientStatus,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
