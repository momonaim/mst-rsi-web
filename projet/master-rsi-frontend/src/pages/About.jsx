import styled from "styled-components";
import profileImage from "../assets/images/fstlogo.png"; // Add your photo here

const AboutContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
`;

const CVSection = styled.section`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  margin-bottom: 2rem;
`;

const ProfileHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 2rem;
`;

const ProfileImage = styled.img`
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #3498db;
`;

const Title = styled.h2`
  color: #2c3e50;
  border-bottom: 2px solid #3498db;
  padding-bottom: 0.5rem;
`;

export default function About() {
  return (
    <AboutContainer>
      <CVSection>
        <ProfileHeader>
          <ProfileImage src={profileImage} alt="Profile" />
          <div>
            <h1>John Doe</h1>
            <p>Master RSI Student</p>
            <p>Email: john.doe@university.edu</p>
            <p>Phone: +123 456 7890</p>
          </div>
        </ProfileHeader>

        <Title>Education</Title>
        <ul>
          <li>Master RSI - Current</li>
          <li>Bachelor in Computer Science - 2020-2023</li>
        </ul>

        <Title>Skills</Title>
        <ul>
          <li>Web Development (React, Laravel)</li>
          <li>Database Management</li>
          <li>JavaScript/TypeScript</li>
          <li>PHP</li>
          <li>Python</li>
        </ul>

        <Title>Projects</Title>
        <ul>
          <li>Matrix Calculator</li>
          <li>Image Management System</li>
          <li>Quiz Application</li>
          <li>Geolocation Service</li>
        </ul>
      </CVSection>
    </AboutContainer>
  );
}
