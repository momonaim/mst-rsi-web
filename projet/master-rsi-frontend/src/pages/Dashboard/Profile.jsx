import { useState, useEffect } from "react";
import styled from "styled-components";
import { useAuth } from "../../contexts/AuthContext";
import api from "../../api/axiosConfig";
import { Form, Input, Button } from "../../components/ui/FormComponents";
import { Formik } from "formik";

const ProfileContainer = styled.div`
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem;
`;

const ProfileHeader = styled.h2`
  color: #2c3e50;
  margin-bottom: 2rem;
  border-bottom: 2px solid #3498db;
  padding-bottom: 0.5rem;
`;

export default function Profile() {
  const { currentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (currentUser) {
      api
        .get(`/etudiants/${currentUser.id}`)
        .then((response) => {
          setProfile(response.data);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching profile:", error);
          setLoading(false);
        });
    }
  }, [currentUser]);

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const response = await api.put(`/etudiants/${currentUser.id}`, values);
      setProfile(response.data);
      setEditMode(false);
      setSuccessMessage("Profile updated successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (error) {
      console.error("Error updating profile:", error);
    }
    setSubmitting(false);
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <ProfileContainer>
      <ProfileHeader>My Profile</ProfileHeader>

      {successMessage && (
        <div className="success-message">{successMessage}</div>
      )}

      {!editMode ? (
        <div>
          <p>
            <strong>Name:</strong> {profile.nom}
          </p>
          <p>
            <strong>Username:</strong> {profile.login}
          </p>
          <p>
            <strong>Note 1:</strong> {profile.note1}
          </p>
          <p>
            <strong>Note 2:</strong> {profile.note2}
          </p>
          <p>
            <strong>Average:</strong> {profile.moyenne}
          </p>
          <p>
            <strong>Location:</strong> {profile.latitude}, {profile.longitude}
          </p>

          <Button
            onClick={() => setEditMode(true)}
            style={{ marginTop: "1rem" }}
          >
            Edit Profile
          </Button>
        </div>
      ) : (
        <Formik
          initialValues={{
            nom: profile.nom,
            login: profile.login,
            note1: profile.note1,
            note2: profile.note2,
            latitude: profile.latitude,
            longitude: profile.longitude,
          }}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form>
              <Input name="nom" type="text" label="Full Name" />
              <Input name="login" type="text" label="Username" disabled />

              <Input name="note1" type="number" label="Note 1" />
              <Input name="note2" type="number" label="Note 2" />

              <Input
                name="latitude"
                type="number"
                step="any"
                label="Latitude"
              />
              <Input
                name="longitude"
                type="number"
                step="any"
                label="Longitude"
              />

              <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Saving..." : "Save Changes"}
                </Button>
                <Button
                  type="button"
                  onClick={() => setEditMode(false)}
                  style={{ background: "#95a5a6" }}
                >
                  Cancel
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      )}
    </ProfileContainer>
  );
}
