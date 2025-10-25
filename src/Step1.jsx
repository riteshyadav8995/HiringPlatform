import React from 'react';

function Step1({ nextStep, handleChange, values }) {
  const continueStep = (e) => {
    e.preventDefault();
    // You can add validation here
    if (!values.firstName || !values.email) {
      alert('Please fill in First Name and Email');
      return;
    }
    nextStep();
  };

  return (
    <form onSubmit={continueStep}>
      <h2>Personal Information</h2>
      <div className="form-group">
        <label>First Name *</label>
        <input
          type="text"
          onChange={handleChange('firstName')}
          value={values.firstName}
          required
        />
      </div>
      <div className="form-group">
        <label>Last Name</label>
        <input
          type="text"
          onChange={handleChange('lastName')}
          value={values.lastName}
        />
      </div>
      <div className="form-group">
        <label>Email *</label>
        <input
          type="email"
          onChange={handleChange('email')}
          value={values.email}
          required
        />
      </div>
      <div className="form-group">
        <label>Phone</label>
        <input
          type="tel"
          onChange={handleChange('phone')}
          value={values.phone}
        />
      </div>
      <div className="button-group">
        <button type="submit" className="btn-primary">
          Next
        </button>
      </div>
    </form>
  );
}

export default Step1;