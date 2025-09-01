import { StyleSheet } from '@react-pdf/renderer';

const pdfStyles = StyleSheet.create({
  // Page layout
  page: {
    padding: 30,
    fontFamily: 'Helvetica',
    backgroundColor: '#111827', // Dark gray background
    color: '#E5E7EB', // Light text color
  },
  
  // Header section
  headerContainer: {
    textAlign: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  role: {
    fontSize: 16,
    color: '#9CA3AF',
    marginBottom: 8,
  },
  contactInfo: {
    fontSize: 10,
    color: '#9CA3AF',
    marginTop: 6,
  },
  
  // Two-column layout container
  twoColumn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  leftColumn: {
    width: '65%',
    paddingRight: 15,
  },
  rightColumn: {
    width: '32%',
  },
  
  // Section styling
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
    paddingBottom: 4,
  },
  text: {
    fontSize: 11,
    color: '#D1D5DB',
    lineHeight: 1.4,
    marginBottom: 6,
  },
  
  // Skills section
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 6,
  },
  skillBox: {
    backgroundColor: '#1F2937',
    border: '1px solid #374151',
    borderRadius: 4,
    padding: '4px 8px',
    fontSize: 9,
    marginRight: 6,
    marginBottom: 6,
    color: '#E5E7EB',
  },
  skillLevel: {
    fontSize: 8,
    color: '#9CA3AF',
    marginTop: 2,
  },
  
  // Projects section
  projectsGrid: {
    flexDirection: 'column',
  },
  projectCard: {
    border: '1px solid #374151',
    borderRadius: 6,
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#1F2937',
  },
  projectTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  projectDesc: {
    fontSize: 10,
    color: '#D1D5DB',
    marginBottom: 6,
    lineHeight: 1.3,
  },
  projectTags: {
    fontSize: 8,
    color: '#9CA3AF',
    fontStyle: 'italic',
  },
  
  // Contact information
  contactItem: {
    fontSize: 10,
    color: '#D1D5DB',
    marginBottom: 4,
  },
  socialLink: {
    fontSize: 9,
    color: '#9CA3AF',
    marginBottom: 3,
  },
  
  // Utility classes
  divider: {
    height: 1,
    backgroundColor: '#374151',
    marginVertical: 12,
  },
  smallText: {
    fontSize: 9,
    color: '#9CA3AF',
  }
});

export default pdfStyles;
