import React from 'react';
import ResumeBuilder from './components/ResumeBuilder';

function App() {
  React.useEffect(() => {
    // Set initial theme
    document.body.classList.add('theme-light');
  }, []);

  return (
    <>
      <ResumeBuilder />
    </>
  );
}

export default App;
