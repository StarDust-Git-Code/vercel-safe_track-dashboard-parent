import React, { createContext, useContext, useState } from 'react';

interface WatchInfo {
  id: string;
  battery: number;
  paired: boolean;
}

interface AddressInfo {
  text: string;
  radius: number;
}

interface SchoolInfo {
  name: string;
  address: string;
}

interface ChildInfo {
  name: string;
  status: string;
}

interface AppState {
  user: { name: string; email: string };
  watch: WatchInfo;
  homeAddress: AddressInfo;
  school: SchoolInfo;
  child: ChildInfo;
  onboardingComplete: boolean;
  isLoggedIn: boolean;
}

interface AppContextType {
  state: AppState;
  setUser: (user: AppState['user']) => void;
  setWatch: (watch: WatchInfo) => void;
  setHomeAddress: (addr: AddressInfo) => void;
  setSchool: (school: SchoolInfo) => void;
  setOnboardingComplete: (val: boolean) => void;
  setLoggedIn: (val: boolean) => void;
}

const defaultState: AppState = {
  user: { name: 'Sarah Jenkins', email: 'sarah@example.com' },
  watch: { id: 'SW-24A5-7X9B-00123', battery: 85, paired: false },
  homeAddress: { text: '221B Baker Street, London', radius: 200 },
  school: { name: 'Green Valley School', address: '128 Green St, London' },
  child: { name: 'Leo', status: 'In Transit' },
  onboardingComplete: false,
  isLoggedIn: false,
};

const AppContext = createContext<AppContextType>({
  state: defaultState,
  setUser: () => {},
  setWatch: () => {},
  setHomeAddress: () => {},
  setSchool: () => {},
  setOnboardingComplete: () => {},
  setLoggedIn: () => {},
});

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(defaultState);

  const setUser = (user: AppState['user']) =>
    setState(prev => ({ ...prev, user }));

  const setWatch = (watch: WatchInfo) =>
    setState(prev => ({ ...prev, watch }));

  const setHomeAddress = (homeAddress: AddressInfo) =>
    setState(prev => ({ ...prev, homeAddress }));

  const setSchool = (school: SchoolInfo) =>
    setState(prev => ({ ...prev, school }));

  const setOnboardingComplete = (onboardingComplete: boolean) =>
    setState(prev => ({ ...prev, onboardingComplete }));

  const setLoggedIn = (isLoggedIn: boolean) =>
    setState(prev => ({ ...prev, isLoggedIn }));

  return (
    <AppContext.Provider
      value={{ state, setUser, setWatch, setHomeAddress, setSchool, setOnboardingComplete, setLoggedIn }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
