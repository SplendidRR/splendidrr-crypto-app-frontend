import React from 'react';

const WarningBanner = () => {
  return (
    <div style={{
      backgroundColor: '#ff9800',
      color: '#000',
      textAlign: 'center',
      padding: '12px',
      fontSize: '14px',
      fontWeight: 'bold',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      ⚠️ STUDENT PROJECT - Educational Demo Only | Not affiliated with Coinbase
    </div>
  );
};

export default WarningBanner;