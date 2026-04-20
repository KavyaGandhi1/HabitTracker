import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, useDummyData } from '../services/firebase';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut as firebaseSignOut 
} from 'firebase/auth';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (useDummyData) {
      const dummyUser = localStorage.getItem('dummy_user');
      if (dummyUser) {
        setCurrentUser(JSON.parse(dummyUser));
      }
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const login = async (email, password) => {
    if (useDummyData) {
      const user = { uid: 'dummy_user_123', email };
      localStorage.setItem('dummy_user', JSON.stringify(user));
      setCurrentUser(user);
      return;
    }
    return signInWithEmailAndPassword(auth, email, password);
  };

  const signup = async (email, password) => {
    if (useDummyData) {
      const user = { uid: 'dummy_user_123', email };
      localStorage.setItem('dummy_user', JSON.stringify(user));
      setCurrentUser(user);
      return;
    }
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const logout = async () => {
    if (useDummyData) {
      localStorage.removeItem('dummy_user');
      setCurrentUser(null);
      return;
    }
    return firebaseSignOut(auth);
  };

  const value = {
    currentUser,
    login,
    signup,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
