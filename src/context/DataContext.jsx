import { createContext, useContext, useState, useCallback } from 'react';
import { properties as initialProperties, initialAppointments, initialMessages } from '../data/mockData';
import { generateId } from '../utils/helpers';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [properties, setProperties] = useState(initialProperties);
  const [appointments, setAppointments] = useState(initialAppointments);
  const [messages, setMessages] = useState(initialMessages);
  const [wishlist, setWishlist] = useState(() => {
    return JSON.parse(localStorage.getItem('ur_wishlist') || '[]');
  });

  // ---- Properties CRUD ----
  const addProperty = useCallback((property) => {
    const newProperty = {
      ...property,
      id: generateId(),
      dateAdded: new Date().toISOString().split('T')[0],
      featured: false,
    };
    setProperties(prev => [newProperty, ...prev]);
    return newProperty;
  }, []);

  const updateProperty = useCallback((id, updates) => {
    setProperties(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  }, []);

  const deleteProperty = useCallback((id) => {
    setProperties(prev => prev.filter(p => p.id !== id));
  }, []);

  // ---- Appointments ----
  const addAppointment = useCallback((appointment) => {
    const newAppointment = {
      ...appointment,
      id: generateId(),
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0],
    };
    setAppointments(prev => [newAppointment, ...prev]);
    return newAppointment;
  }, []);

  const updateAppointmentStatus = useCallback((id, status) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  }, []);

  // ---- Messages ----
  const addMessage = useCallback((message) => {
    const newMessage = {
      ...message,
      id: generateId(),
      date: new Date().toISOString().split('T')[0],
      read: false,
    };
    setMessages(prev => [newMessage, ...prev]);
    return newMessage;
  }, []);

  const markMessageRead = useCallback((id) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, read: true } : m));
  }, []);

  // ---- Wishlist ----
  const toggleWishlist = useCallback((propertyId) => {
    setWishlist(prev => {
      const next = prev.includes(propertyId)
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId];
      localStorage.setItem('ur_wishlist', JSON.stringify(next));
      return next;
    });
  }, []);

  const isInWishlist = useCallback((propertyId) => {
    return wishlist.includes(propertyId);
  }, [wishlist]);

  // ---- Derived stats ----
  const stats = {
    totalProperties: properties.filter(p => p.status === 'Active').length,
    pendingAppointments: appointments.filter(a => a.status === 'pending').length,
    acceptedAppointments: appointments.filter(a => a.status === 'accepted').length,
    unreadMessages: messages.filter(m => !m.read).length,
    totalAppointments: appointments.length,
    totalMessages: messages.length,
  };

  return (
    <DataContext.Provider value={{
      properties,
      appointments,
      messages,
      wishlist,
      stats,
      addProperty,
      updateProperty,
      deleteProperty,
      addAppointment,
      updateAppointmentStatus,
      addMessage,
      markMessageRead,
      toggleWishlist,
      isInWishlist,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within DataProvider');
  return context;
}
