import React from 'react';

class PDFErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('PDF Error:', error);
    console.error('Error Info:', errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '10px 20px',
          backgroundColor: '#f44336',
          color: 'white',
          borderRadius: '5px',
          display: 'inline-block',
          cursor: 'not-allowed'
        }}>
          Error generating PDF
        </div>
      );
    }

    return this.props.children;
  }
}

export default PDFErrorBoundary;
