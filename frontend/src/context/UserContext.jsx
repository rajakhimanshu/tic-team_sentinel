import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null); // { name, phone, skills, lat, lng, language, appliedJobs: [] }

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);

  const applyToJob = (jobId) => {
    setUser(prev => ({
      ...prev,
      appliedJobs: [...(prev?.appliedJobs || []), jobId]
    }));
  };

  return (
    <UserContext.Provider value={{ user, setUser, login, logout, applyToJob }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used within a UserProvider");
  return context;
};
