import { createContext, useState } from 'react';
export const ProfileContext = createContext("anonimous");

export const ProfileProvider = ({ children }) => {
  const [profile, setProfile] = useState('anonimous');

  return (
    <ProfileContext.Provider value={{ profile, setProfile }}>
      {children}
    </ProfileContext.Provider>
  );
};