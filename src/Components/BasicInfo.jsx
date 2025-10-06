import React from 'react';
import { useNavigate } from 'react-router-dom';

function BasicInfo({ formData, setFormData }) {
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    navigate('/questions');
  };

  return (
    <div>
      <h2>Basic Information</h2>
      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <button onClick={handleNext}>Next</button>
    </div>
  );
}

export default BasicInfo;
