import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  TextField,
  Typography,
  MenuItem,
  Button,
} from "@mui/material";

const Profile = () => {
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    year: "",
  });

  // Simulate logged-in user with token (dummy)
  const dummyToken = "dummy-auth-token";
  const dummyUserData = {
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@campus.edu",
    department: "CSE",
    year: "3",
  };

  useEffect(() => {
    if (dummyToken) {
      // Simulate fetching data with token
      setProfile(dummyUserData);
    }
  }, []);

  const handleChange = (e) => {
    setProfile((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSave = () => {
    console.log("Saved Profile:", profile);
    // Later: send to server using token
  };

  return (
    <Box sx={{ padding: "30px" }}>
      <Typography variant="h5" sx={{ mb: 3 }}>
        My Profile
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="First Name"
            name="firstName"
            value={profile.firstName}
            onChange={handleChange}
            sx={{ backgroundColor: "#f9f9f9" }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Last Name"
            name="lastName"
            value={profile.lastName}
            onChange={handleChange}
            sx={{ backgroundColor: "#f9f9f9" }}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Email ID"
            name="email"
            value={profile.email}
            InputProps={{ readOnly: true }}
            sx={{ backgroundColor: "#f1f1f1" }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Department"
            name="department"
            value={profile.department}
            onChange={handleChange}
            select
            sx={{ backgroundColor: "#f9f9f9" }}
          >
            <MenuItem value="CSE">Computer Science</MenuItem>
            <MenuItem value="ECE">Electronics</MenuItem>
            <MenuItem value="ME">Mechanical</MenuItem>
            <MenuItem value="CE">Civil</MenuItem>
            <MenuItem value="EE">Electrical</MenuItem>
          </TextField>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Year"
            name="year"
            value={profile.year}
            onChange={handleChange}
            select
            sx={{ backgroundColor: "#f9f9f9" }}
          >
            <MenuItem value="1">1st Year</MenuItem>
            <MenuItem value="2">2nd Year</MenuItem>
            <MenuItem value="3">3rd Year</MenuItem>
            <MenuItem value="4">4th Year</MenuItem>
          </TextField>
        </Grid>
      </Grid>

      <Button
        variant="contained"
        sx={{ mt: 4 }}
        onClick={handleSave}
      >
        Save Profile
      </Button>
    </Box>
  );
};

export default Profile;
