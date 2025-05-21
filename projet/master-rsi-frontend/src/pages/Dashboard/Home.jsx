import { useEffect, useState } from "react";
import styled from "styled-components";
import { useAuth } from "../../contexts/AuthContext";
import api from "../../api/axiosConfig";
import {
  Card,
  CardGrid,
  Button,
} from "../../components/ui/DashboardComponents";

const HomeContainer = styled.div`
  padding: 2rem;
`;

const WelcomeMessage = styled.h2`
  color: #2c3e50;
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h3`
  color: #3498db;
  margin: 1.5rem 0;
  border-bottom: 2px solid #3498db;
  padding-bottom: 0.5rem;
`;

export default function Home() {
  const { currentUser } = useAuth();
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (currentUser) {
      api
        .get(`/etudiants/${currentUser.id}`)
        .then((response) => {
          setStudentData(response.data);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching student data:", error);
          setLoading(false);
        });
    }
  }, [currentUser]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <HomeContainer>
      <WelcomeMessage>
        Welcome, {studentData?.nom || currentUser?.nom}!
      </WelcomeMessage>

      {/* Student Information Section */}
      <SectionTitle>Your Information</SectionTitle>
      <CardGrid>
        <Card>
          <h4>Student Details</h4>
          <p>
            <strong>Username:</strong> {studentData?.login}
          </p>
          <p>
            <strong>Note 1:</strong> {studentData?.note1}
          </p>
          <p>
            <strong>Note 2:</strong> {studentData?.note2}
          </p>
          <p>
            <strong>Average:</strong> {studentData?.moyenne}
          </p>
        </Card>

        <Card>
          <h4>Location</h4>
          {studentData?.latitude && studentData?.longitude ? (
            <>
              <p>
                <strong>Latitude:</strong> {studentData.latitude}
              </p>
              <p>
                <strong>Longitude:</strong> {studentData.longitude}
              </p>
            </>
          ) : (
            <p>No location data available</p>
          )}
        </Card>
      </CardGrid>

      {/* Quick Access Section */}
      <SectionTitle>Project Quick Access</SectionTitle>
      <CardGrid>
        <Card>
          <h4>Matrix Operations</h4>
          <p>Perform matrix calculations and transformations</p>
          <Button to="/projects/matrix">Go to Matrix Tool</Button>
        </Card>

        <Card>
          <h4>Image Management</h4>
          <p>Upload and view images in database</p>
          <Button to="/projects/images">Go to Images</Button>
        </Card>

        <Card>
          <h4>Quizzes</h4>
          <p>Test your knowledge with our quizzes</p>
          <Button to="/projects/quiz">Take a Quiz</Button>
        </Card>
      </CardGrid>
    </HomeContainer>
  );
}
