// EnteredDetails.js
import React from 'react';
import { useNavigate } from 'react-router-dom';

function EnteredDetails({ formData }) {
  const navigate = useNavigate();

  const handleSubmit = () => {
    console.log('Form Data Submitted:', formData);
    navigate('/thank-you');
  };

  return (
    <div>
      <h2>Review Your Details</h2>
      <pre>{JSON.stringify(formData, null, 2)}</pre>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default EnteredDetails;
