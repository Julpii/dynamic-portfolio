import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { getFirestore, collection, query, where, onSnapshot } from 'firebase/firestore';

const PDFGenerator = () => {
  const { userProfile, currentUser } = useAuth();
  const [userProjects, setUserProjects] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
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
        setLoading(false);
      });

      return () => unsubscribe();
    } else {
      setLoading(false);
    }
  }, [currentUser]);

  const generatePDF = async () => {
    try {
      // Dynamically import jsPDF to avoid SSR issues
      const { jsPDF } = await import('jspdf');
      
      const doc = new jsPDF();
      const portfolio = userProfile?.portfolio || {};
      const skills = Array.isArray(portfolio.allSkills) ? portfolio.allSkills : [];
      const socialLinks = portfolio.socialLinks || {};
      
      // Set dark theme background
      doc.setFillColor(17, 24, 39); // #111827 
      doc.rect(0, 0, 210, 297, 'F');
      
      // Set text color to light
      doc.setTextColor(229, 231, 235); // #E5E7EB
      
      // Header sectionx
      doc.setFontSize(28);
      doc.setFont(undefined, 'bold');
      doc.text(portfolio.name || 'Your Name', 105, 30, { align: 'center' });
      
      doc.setFontSize(16);
      doc.setFont(undefined, 'normal');
      doc.setTextColor(156, 163, 175); // #9CA3AF 
      doc.text(portfolio.title || 'Professional Title', 105, 40, { align: 'center' });
      
      // Contact info
      doc.setFontSize(10);
      const contactInfo = [portfolio.email, portfolio.phone, portfolio.location].filter(Boolean);
      doc.text(contactInfo.join(' • '), 105, 50, { align: 'center' });
      
      // Divider line
      doc.setDrawColor(55, 65, 81); // #374151 - border color
      doc.line(20, 55, 190, 55);
      
      // About Me section
      doc.setFontSize(16);
      doc.setFont(undefined, 'bold');
      doc.setTextColor(255, 255, 255); // White text for section titles
      doc.text('ABOUT ME', 20, 70);
      
      doc.setFontSize(11);
      doc.setFont(undefined, 'normal');
      doc.setTextColor(209, 213, 219); // #D1D5DB - light text
      const aboutText = portfolio.bio || 'Passionate professional with expertise in various technologies and a strong drive for creating innovative solutions.';
      const splitAbout = doc.splitTextToSize(aboutText, 170);
      doc.text(splitAbout, 20, 80);
      let yPosition = 80 + splitAbout.length * 5 + 15;
      
      // Skills section
      doc.setFontSize(16);
      doc.setFont(undefined, 'bold');
      doc.setTextColor(255, 255, 255);
      doc.text('SKILLS', 20, yPosition);
      yPosition += 10;
      
      if (skills.length > 0) {
        skills.forEach((skill, index) => {
          if (yPosition > 250) {
            doc.addPage();
            yPosition = 20;
            // Set background and text colors for new page
            doc.setFillColor(17, 24, 39);
            doc.rect(0, 0, 210, 297, 'F');
            doc.setTextColor(229, 231, 235);
          }
          
          doc.setFontSize(11);
          doc.setFont(undefined, 'bold');
          doc.text(skill.name || 'Untitled Skill', 20, yPosition);
          yPosition += 6;
          
          if (skill.level) {
            // Skill level bar background
            doc.setFillColor(55, 65, 81); // #374151 - border color
            doc.rect(20, yPosition, 170, 4, 'F');
            
            // Skill level bar fill
            doc.setFillColor(167, 139, 250); // #a78bfa - primary color
            doc.rect(20, yPosition, (170 * skill.level) / 100, 4, 'F');
            
            yPosition += 8;
            
            // Skill level percentage
            doc.setFontSize(9);
            doc.setTextColor(156, 163, 175); // #9CA3AF - muted text
            doc.text(`${skill.level}%`, 195, yPosition - 2, { align: 'right' });
          } else {
            yPosition += 4;
          }
          
          yPosition += 8; // Space between skills
        });
      } else {
        doc.setFontSize(11);
        doc.setTextColor(156, 163, 175); // #9CA3AF - muted text
        doc.text('No skills added yet', 20, yPosition);
        yPosition += 10;
      }
      
      yPosition += 10;
      
      // Projects section
      doc.setFontSize(16);
      doc.setFont(undefined, 'bold');
      doc.setTextColor(255, 255, 255);
      doc.text('PROJECTS', 20, yPosition);
      yPosition += 10;
      
      if (userProjects.length > 0) {
        userProjects.forEach((project, index) => {
          if (yPosition > 250) {
            doc.addPage();
            yPosition = 20;
            // Set background and text colors for new page
            doc.setFillColor(17, 24, 39);
            doc.rect(0, 0, 210, 297, 'F');
            doc.setTextColor(229, 231, 235);
          }
          
          // Project card background
          doc.setFillColor(31, 41, 55); // #1F2937 - card background
          doc.rect(20, yPosition, 170, 40, 'F');
          doc.setDrawColor(55, 65, 81); // #374151 - border color
          doc.rect(20, yPosition, 170, 40, 'S');
          
          // Project title
          doc.setFontSize(12);
          doc.setFont(undefined, 'bold');
          doc.setTextColor(255, 255, 255);
          doc.text(project.title || 'Untitled Project', 25, yPosition + 8);
          
          // Project description
          doc.setFontSize(10);
          doc.setFont(undefined, 'normal');
          doc.setTextColor(209, 213, 219);
          const description = project.description || 'No description available';
          const shortDesc = description.length > 80 ? description.substring(0, 80) + '...' : description;
          doc.text(shortDesc, 25, yPosition + 18);
          
          // Project tags
          if (project.tags && project.tags.length > 0) {
            doc.setFontSize(8);
            doc.setTextColor(156, 163, 175);
            doc.text(`Technologies: ${project.tags.join(', ')}`, 25, yPosition + 28);
          }
          
          yPosition += 50; // Space between project cards
        });
      } else {
        doc.setFontSize(11);
        doc.setTextColor(156, 163, 175);
        doc.text('No projects available', 20, yPosition);
        yPosition += 10;
      }
      
      // Social Links section
      if (yPosition > 220) {
        doc.addPage();
        yPosition = 20;
        // Set background and text colors for new page
        doc.setFillColor(17, 24, 39);
        doc.rect(0, 0, 210, 297, 'F');
        doc.setTextColor(229, 231, 235);
      }
      
      doc.setFontSize(16);
      doc.setFont(undefined, 'bold');
      doc.setTextColor(255, 255, 255);
      doc.text('SOCIAL LINKS', 20, yPosition);
      yPosition += 15;
      
      const socialEntries = Object.entries(socialLinks).filter(([_, url]) => url);
      if (socialEntries.length > 0) {
        socialEntries.forEach(([platform, url]) => {
          if (yPosition > 250) {
            doc.addPage();
            yPosition = 20;
            // Set background and text colors for new page
            doc.setFillColor(17, 24, 39);
            doc.rect(0, 0, 210, 297, 'F');
            doc.setTextColor(229, 231, 235);
          }
          
          // Social link card
          doc.setFillColor(31, 41, 55); // #1F2937 - card background
          doc.rect(20, yPosition, 170, 15, 'F');
          doc.setDrawColor(55, 65, 81); // #374151 - border color
          doc.rect(20, yPosition, 170, 15, 'S');
          
          // Platform name
          doc.setFontSize(11);
          doc.setFont(undefined, 'bold');
          doc.setTextColor(167, 139, 250); // #a78bfa - primary color
          doc.text(platform.charAt(0).toUpperCase() + platform.slice(1), 25, yPosition + 8);
          
          // URL
          doc.setFontSize(9);
          doc.setFont(undefined, 'normal');
          doc.setTextColor(209, 213, 219);
          const shortUrl = url.length > 30 ? url.substring(0, 30) + '...' : url;
          doc.text(shortUrl, 80, yPosition + 8);
          
          yPosition += 20; // Space between social links
        });
      } else {
        doc.setFontSize(11);
        doc.setTextColor(156, 163, 175);
        doc.text('No social links added', 20, yPosition);
        yPosition += 10;
      }
      
      // Save the PDF
      doc.save('CV.pdf');
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  return (
    <button
      onClick={generatePDF}
      disabled={loading}
      style={{
        textDecoration: 'none',
        padding: '10px 20px',
        backgroundColor: '#4CAF50',
        color: 'white',
        borderRadius: '5px',
        display: 'inline-block',
        border: 'none',
        cursor: loading ? 'not-allowed' : 'pointer',
        opacity: loading ? 0.7 : 1
      }}
    >
      {loading ? 'Loading...' : 'Download CV as PDF'}
    </button>
  );
};

export default PDFGenerator;
