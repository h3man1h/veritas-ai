import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import UploadSection from './components/UploadSection';
import AnalysisProgress from './components/AnalysisProgress';
import ResultsDashboard from './components/ResultsDashboard';
import './App.css';

function App() {
  const [appState, setAppState] = useState('idle'); // idle, analyzing, results

  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        {appState === 'idle' && (
          <>
            <Hero />
            <UploadSection onAnalyze={(data) => {
              console.log("Analyzing data:", data);
              setAppState('analyzing');
            }} />
          </>
        )}
        
        {appState === 'analyzing' && (
          <AnalysisProgress onComplete={() => setAppState('results')} />
        )}

        {appState === 'results' && (
          <ResultsDashboard onReset={() => setAppState('idle')} />
        )}
      </main>
    </div>
  );
}

export default App;
