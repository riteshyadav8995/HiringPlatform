import React from 'react';

// We pass in job data as 'props'
function JobListing({ title, location, type }) {
  
  // In a real app, this button would link to the Apply.jsx form
  const handleApply = () => {
    alert(`Applying for: ${title}`);
    // Next step: use react-router-dom to navigate to '/apply'
  };

  return (
    <div className="job-listing">
      <div className="job-info">
        <h3>{title}</h3>
        <p>{location}  •  {type}</p>
      </div>
      <div className="job-apply">
        <button className="btn-primary" onClick={handleApply}>
          Apply Now
        </button>
      </div>
    </div>
  );
}

export default JobListing;