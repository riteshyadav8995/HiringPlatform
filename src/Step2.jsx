import React from 'react';

function Step2({ nextStep, prevStep, handleChange, values }) {
  const continueStep = (e) => {
    e.preventDefault();
    nextStep();
  };

  const backStep = (e) => {
    e.preventDefault();
    prevStep();
  };

  return (
    <form onSubmit={continueStep}>
      <h2>Professional Experience</h2>
      <div className="form-group">
        <label>Current/Last Job Title</label>
        <input
          type="text"
          onChange={handleChange('jobTitle')}
          value={values.jobTitle}
        />
      </div>
      <div className="form-group">
        <label>Current/Last Company</label>
        <input
          type="text"
          onChange={handleChange('company')}
          value={values.company}
        />
      </div>
      <div className="form-group">
        <label>Upload Resume *</label>
        <input type="file" onChange={handleChange('resume')} required />
      </div>
      <div className="button-group space-between">
        <button type="button" className="btn-secondary" onClick={backStep}>
          Back
        </button>
        <button type="submit" className="btn-primary">
          Next
        </button>
      </div>
    </form>
  );
}

export default Step2;