import React, { useState, useEffect } from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import PortfolioPDF from '../pdfStyles.jsx'; // This is the PDF component
import PDFErrorBoundary from '../PDFErrorBoundary';
import { useAuth } from '../../contexts/AuthContext';
import { getFirestore, collection, query, where, onSnapshot } from 'firebase/firestore';

const DownloadCVButton = () => {
  const { userProfile, currentUser } = useAuth();
  const [userProjects, setUserProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (currentUser) {
      const db = getFirestore();
      const q = query(
        collection(db, 'projects'),
        where('userId', '==', currentUser.uid)
      );
      
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const projects = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        console.log('Fetched projects for PDF:', projects);
        setUserProjects(projects);
        setLoading(false);
      }, (error) => {
        console.error('Error fetching projects for PDF:', error);
        console.error('Error details:', error.code, error.message);
        setLoading(false);
      });

      return () => unsubscribe();
    } else {
      setLoading(false);
    }
  }, [currentUser]);


  const pdfData = {
    ...userProfile,
    portfolio: {
      ...(userProfile?.portfolio || {}),
      projects: userProjects
    }
  };

  return (
    <PDFErrorBoundary>
      <PDFDownloadLink
        document={<PortfolioPDF userProfile={pdfData} />}
        fileName="CV.pdf"
        style={{
          textDecoration: 'none',
          padding: '10px 20px',
          backgroundColor: '#4CAF50',
          color: 'white',
          borderRadius: '5px',
          display: 'inline-block',
        }}
      >
        {({ loading: pdfLoading }) => (pdfLoading || loading ? 'Loading document...' : 'Download CV as PDF')}
      </PDFDownloadLink>
    </PDFErrorBoundary>
  );
};

export default DownloadCVButton;
