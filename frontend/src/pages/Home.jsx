import React from 'react';
import JobCard from '../components/JobCard';
import ResumeGenerator from '../components/ResumeGenerator';

const MOCK_USER = {
  name: "Sunita Devi",
  phone: "9876543210",
  skills: ["Silai", "Cooking", "Cleaning"],
  area: "Bhopal, MP",
  experience: 3,
  lat: 23.2599,
  lng: 77.4126
};

const MOCK_JOBS = [
  {
    id: 1,
    title: "Silai Worker (Mahila)",
    companyName: "Local Factory Corp",
    isVerified: true,
    skills: ["Silai", "Packing"],
    distance: "2.3 km",
    salary: 8000,
    trustScore: 88,
    lat: 23.26, lng: 77.42
  },
  {
    id: 2,
    title: "Kitchen Helper",
    companyName: "A1 Food Canteen",
    isVerified: false,
    skills: ["Cooking", "Cleaning"],
    distance: "5.1 km",
    salary: 6500,
    trustScore: 65,
    lat: 23.29, lng: 77.45
  },
  {
    id: 3,
    title: "Cleaning Staff",
    companyName: "City Hospital",
    isVerified: true,
    skills: ["Cleaning", "Nursing Help"],
    distance: "8.0 km",
    salary: 9000,
    trustScore: 42,
    lat: 23.31, lng: 77.50
  }
];

const Home = () => {
  return (
    <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto', fontFamily: '"DM Sans", sans-serif', background: '#f2e8da', minHeight: '100vh' }}>
      
      <h1 style={{color: '#7a1520', fontFamily: '"Playfair Display", serif', marginBottom: '24px'}}>User Portal Demo</h1>
      
      {/* Resume Generator Component Embedded */}
      <section style={{marginBottom: '40px'}}>
        <ResumeGenerator user={MOCK_USER} />
      </section>

      {/* Basic representation of Job Listing displaying the tags */}
      <section>
        <h2 style={{color: '#7a1520', fontFamily: '"Playfair Display", serif', marginBottom: '16px'}}>Aas-Paas Ki Naukriyan (Nearby Jobs)</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {MOCK_JOBS.map(job => (
            <JobCard key={job.id} job={job} currentUser={MOCK_USER} />
          ))}
        </div>
      </section>
      
    </div>
  );
};

export default Home;
