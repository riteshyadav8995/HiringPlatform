import React from 'react';
import Navbar from './Navbar';
import JobListing from './JobListing';

// Sample data for the job listings
const jobs = [
  {
    title: 'Frontend Developer (React)',
    location: 'Remote',
    type: 'Full-time',
  },
  {
    title: 'Node.js Backend Engineer',
    location: 'Patna, India',
    type: 'Full-time',
  },
  {
    title: 'UI/UX Designer',
    location: 'Remote',
    type: 'Contract',
  },
];

function Dashboard() {
  return (
    <>
      <Navbar />
      <div className="dashboard-container">
        <h1 className="dashboard-title">Open Positions</h1>
        <div className="job-list">
          {jobs.map((job, index) => (
            <JobListing
              key={index}
              title={job.title}
              location={job.location}
              type={job.type}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default Dashboard;