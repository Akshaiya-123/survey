// AdditionalQuestions.js


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AdditionalQuestions({ formData, setFormData }) {
  const [otherProfession, setOtherProfession] = useState('');
  const [otherInterest, setOtherInterest] = useState('');
  const [otherReference, setOtherReference] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = () => {
    let updatedData = { ...formData };

    if (formData.profession === 'Others') {
      updatedData.profession = otherProfession;
    }

    if (formData.interest === 'Others') {
      updatedData.interest = otherInterest;
    }

    if (formData.reference === 'Others') {
      updatedData.reference = otherReference;
    }

    setFormData(updatedData);
    navigate('/review');
  };

  return (
    <div>
      <h2>Additional Questions</h2>

      {/* Profession */}
      <label>Profession:</label>
      <select name="profession" onChange={handleChange}>
        <option value="">-- Select Profession --</option>
        <option value="Engineer">Engineer</option>
        <option value="Student">Student</option>
        <option value="Others">Others</option>
      </select>
      {formData.profession === 'Others' && (
        <input
          placeholder="Enter your profession"
          value={otherProfession}
          onChange={(e) => setOtherProfession(e.target.value)}
        />
      )}

      {/* Interest */}
      <label>Area of Interest:</label>
      <select name="interest" onChange={handleChange}>
        <option value="">-- Select Interest --</option>
        <option value="Developer">Developer</option>
        <option value="Designer">Designer</option>
        <option value="Manager">Manager</option>
        <option value="Others">Others</option>
      </select>
      {formData.interest === 'Others' && (
        <input
          placeholder="Enter your interest"
          value={otherInterest}
          onChange={(e) => setOtherInterest(e.target.value)}
        />
      )}

      {/* Reference */}
      <label>How did you hear about us?</label>
      <select name="reference" onChange={handleChange}>
        <option value="">-- Select Source --</option>
        <option value="Social Media">Social Media</option>
        <option value="Friend">Friend</option>
        <option value="Advertisement">Advertisement</option>
        <option value="Others">Others</option>
      </select>
      {formData.reference === 'Others' && (
        <input
          placeholder="Enter source"
          value={otherReference}
          onChange={(e) => setOtherReference(e.target.value)}
        />
      )}

      <br />
      <button onClick={handleSubmit}>Next</button>
    </div>
  );
}

export default AdditionalQuestions;

