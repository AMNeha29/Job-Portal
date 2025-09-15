import React from "react";
import Navbar from "../Navbar";
import { getLogoSrc } from "../../../src/components/Utility/utils";
const SaveJobs = () => {
  // Dummy data
  const dummyJobs = [
   
  ];

  // Get jobs from localStorage (can be a single job or an array)
  const storedJobs = JSON.parse(localStorage.getItem("savedJob")) || [];

  // Ensure storedJobs is always an array
  const jobs = Array.isArray(storedJobs)
    ? [...dummyJobs, ...storedJobs]
    : [...dummyJobs, storedJobs];

  return (
    <div>
      <Navbar />
      <div className="jobs-for-you">
        <div className="job-background">
          <div className="title">
            <h2>Saved Jobs</h2>
          </div>
        </div>
        <div className="job-section">
          <div className="job-page">
            {jobs.map(({ logo, company, position, location, role }, index) => (
              <div className="job-list" key={index}>
                <div className="job-card">
                  <div className="job-name">
                   <img src={getLogoSrc(logo)} alt="logo" className="job-profile" />
                    <div className="job-detail">
                      <h4>{company}</h4>
                      <h3>{position}</h3>
                      <div className="category">
                        <p>{location}</p>
                        <p>{role}</p>
                      </div>
                    </div>
                  </div>
                  <div className="job-posting"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SaveJobs;
