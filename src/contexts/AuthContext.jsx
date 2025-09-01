import { createContext, useContext, useEffect, useState } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { auth, db } from '../lib/firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState(null);

  
  const signup = async (email, password, displayName) => {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      
      await updateProfile(result.user, { displayName });
      
      const initialPortfolio = {
        name: displayName,
        title: 'Portfolio',
        bio: '',
        location: '',
        phone: '',
        email: result.user.email,
        socialLinks: {
          github: '',
          linkedin: '',
          twitter: '',
          website: ''
        }
      };

      // Create user profile in Firestore (private)
      await setDoc(doc(db, 'users', result.user.uid), {
        uid: result.user.uid,
        email: result.user.email,
        displayName: displayName,
        createdAt: new Date().toISOString(),
        portfolio: initialPortfolio
      });

      // Create public portfolio doc for viewing (public read)
      await setDoc(doc(db, 'portfolios', result.user.uid), {
        uid: result.user.uid,
        portfolio: initialPortfolio,
        updatedAt: new Date().toISOString()
      });

      return result;
    } catch (error) {
      throw error;
    }
  };


  const signin = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  
  const signout = () => {
    return signOut(auth);
  };

  
  const getUserProfile = async (uid) => {
    try {
      const docRef = doc(db, 'users', uid);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return docSnap.data();
      } else {
        console.log('No such document!');
        return null;
      }
    } catch (error) {
      console.error('Error getting user profile:', error);
      return null;
    }
  };


  const updateUserProfile = async (uid, profileData) => {
    try {
      
      await setDoc(doc(db, 'users', uid), profileData, { merge: true });

    
      const portfolioPayload = profileData.portfolio ? profileData.portfolio : profileData;
      await setDoc(
        doc(db, 'portfolios', uid),
        { uid, portfolio: portfolioPayload, updatedAt: new Date().toISOString() },
        { merge: true }
      );

      setUserProfile((prev) => ({ ...(prev || {}), ...(profileData || {}) }));
    } catch (error) {
      throw error;
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      
      if (user) {
        const profile = await getUserProfile(user.uid);
        setUserProfile(profile);
      } else {
        setUserProfile(null);
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userProfile,
    signup,
    signin,
    signout,
    updateUserProfile,
    getUserProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
