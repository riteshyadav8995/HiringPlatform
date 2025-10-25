import React, { useState } from 'react';
import Step1 from './Step1.jsx';
import Step2 from './Step2.jsx';
import Step3 from './Step3.jsx';

function Apply() {
  // State for the current step
  const [step, setStep] = useState(1);

  // State for all form data
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    jobTitle: '',
    company: '',
    resume: null,
  });

  // Proceed to the next step
  const nextStep = () => {
    setStep(step + 1);
  };

  // Go back to the previous step
  const prevStep = () => {
    setStep(step - 1);
  };

  // Handle field changes
  const handleChange = (input) => (e) => {
    const value = input === 'resume' ? e.target.files[0] : e.target.value;
    setFormData({ ...formData, [input]: value });
  };

  // Handle final form submission
  const handleSubmit = () => {
    // This is where you would send the data to a backend.
    console.log('Form Data Submitted:');
    console.log(formData);
    alert('Application Submitted Successfully!');
    setStep(1); // Reset to first step
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      jobTitle: '',
      company: '',
      resume: null,
    });
  };

  // Render the correct step based on the 'step' state
  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <Step1
            nextStep={nextStep}
            handleChange={handleChange}
            values={formData}
          />
        );
      case 2:
        return (
          <Step2
            nextStep={nextStep}
            prevStep={prevStep}
            handleChange={handleChange}
            values={formData}
          />
        );
      case 3:
        return (
          <Step3
            prevStep={prevStep}
            handleSubmit={handleSubmit}
            values={formData}
          />
        );
      default:
        return <div>Error: Unknown step</div>;
    }
  };

  return (
    <div className="form-container">
      <div className="step-indicator">
        <span className={step >= 1 ? 'active' : ''}>1</span>
        <span className={step >= 2 ? 'active' : ''}>2</span>
        <span className={step >= 3 ? 'active' : ''}>3</span>
      </div>
      {renderStep()}
    </div>
  );
}

export default Apply;