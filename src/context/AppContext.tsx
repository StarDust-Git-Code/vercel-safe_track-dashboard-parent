import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChange, signIn, signUp, signOutUser, type FirebaseUser } from '../services/authService';
import { authApi } from '../services/api';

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
  user: { name: string; email: string; uid?: string };
  watch: WatchInfo;
  homeAddress: AddressInfo;
  school: SchoolInfo;
  child: ChildInfo;
  onboardingComplete: boolean;
  isLoggedIn: boolean;
  authLoading: boolean;
}

interface AppContextType {
  state: AppState;
  firebaseUser: FirebaseUser | null;
  setUser: (user: AppState['user']) => void;
  setWatch: (watch: WatchInfo) => void;
  setHomeAddress: (addr: AddressInfo) => void;
  setSchool: (school: SchoolInfo) => void;
  setOnboardingComplete: (val: boolean) => void;
  setLoggedIn: (val: boolean) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
}

const defaultState: AppState = {
  user: { name: '', email: '' },
  watch: { id: '', battery: 0, paired: false },
  homeAddress: { text: '', radius: 200 },
  school: { name: '', address: '' },
  child: { name: '', status: 'Unknown' },
  onboardingComplete: false,
  isLoggedIn: false,
  authLoading: true,
};

const AppContext = createContext<AppContextType>({
  state: defaultState,
  firebaseUser: null,
  setUser: () => {},
  setWatch: () => {},
  setHomeAddress: () => {},
  setSchool: () => {},
  setOnboardingComplete: () => {},
  setLoggedIn: () => {},
  login: async () => {},
  register: async () => {},
  logout: async () => {},
});

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(defaultState);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);

  // Listen to Firebase auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChange(async (user) => {
      setFirebaseUser(user);
      if (user) {
        // Sync user profile from backend
        const res = await authApi.getProfile();
        const profile = res.data as Record<string, unknown> | undefined;
        setState(prev => ({
          ...prev,
          isLoggedIn: true,
          authLoading: false,
          user: {
            name: user.displayName || (profile?.name as string) || '',
            email: user.email || '',
            uid: user.uid,
          },
        }));
      } else {
        setState(prev => ({
          ...prev,
          isLoggedIn: false,
          authLoading: false,
          user: { name: '', email: '' },
        }));
      }
    });
    return unsubscribe;
  }, []);

  const login = async (email: string, password: string) => {
    await signIn(email, password);
  };

  const register = async (email: string, password: string, name: string) => {
    await signUp(email, password, name);
  };

  const logout = async () => {
    await signOutUser();
    setState(prev => ({
      ...prev,
      isLoggedIn: false,
      user: { name: '', email: '' },
      onboardingComplete: false,
    }));
  };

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
      value={{
        state,
        firebaseUser,
        setUser,
        setWatch,
        setHomeAddress,
        setSchool,
        setOnboardingComplete,
        setLoggedIn,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
