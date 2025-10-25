import React from 'react';

function Step3({ prevStep, handleSubmit, values }) {
  const backStep = (e) => {
    e.preventDefault();
    prevStep();
  };

  const submit = (e) => {
    e.preventDefault();
    handleSubmit();
  };

  return (
    <form onSubmit={submit}>
      <h2>Review Your Application</h2>
      <div className="review-details">
        <strong>Personal Info:</strong>
        <p>Name: {`${values.firstName} ${values.lastName}`}</p>
        <p>Email: {values.email}</p>
        <p>Phone: {values.phone}</p>
        
        <hr />

        <strong>Experience:</strong>
        <p>Job Title: {values.jobTitle || 'N/A'}</p>
        <p>Company: {values.company || 'N/A'}</p>
        
        <hr />
        
        <strong>Documents:</strong>
        <p>Resume: {values.resume ? values.resume.name : 'No file chosen'}</p>
      </div>

      <div className="button-group space-between">
        <button type="button" className="btn-secondary" onClick={backStep}>
          Back
        </button>
        <button type="submit" className="btn-primary">
          Submit Application
        </button>
      </div>
    </form>
  );
}

export default Step3;