import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'

/*function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App*/
// App.js
/*import React, { useEffect, useState } from 'react';*/
import BasicInfo from './components/BasicInfo';
import AdditionalQuestions from './components/AdditionalQuestions';
import EnteredDetails from './components/EnteredDetails';
import ThankYouPage from './components/ThankYouPage';
import About from './components/About';

function App() {
  const [formData, setFormData] = useState({});

  return (
    <Router>
      <Routes>
        <Route path="/" element={<BasicInfo formData={formData} setFormData={setFormData} />} />
        <Route path="/questions" element={<AdditionalQuestions formData={formData} setFormData={setFormData} />} />
        <Route path="/review" element={<EnteredDetails formData={formData} />} />
        <Route path="/thank-you" element={<ThankYouPage />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;
