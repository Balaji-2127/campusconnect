import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Tabs,
  Tab,
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
} from "@mui/material";

// Dummy Data
const students = [
  { id: 1, name: "Alice Sharma", email: "alice@campus.edu", year: "3" },
  { id: 2, name: "Rahul Mehta", email: "rahul@campus.edu", year: "2" },
  { id: 3, name: "Zara Ali", email: "zara@campus.edu", year: "4" },
];

const clubs = [
  { id: 1, name: "Drama Club", president: "Ayaan Khan" },
  { id: 2, name: "Tech Club", president: "Riya Mehta" },
  { id: 3, name: "Sports Club", president: "Karan Thakur" },
];

const events = [
  { id: 1, name: "Tech Expo", date: "2025-04-15", venue: "Auditorium" },
  { id: 2, name: "Music Night", date: "2025-04-18", venue: "Lawn" },
  { id: 3, name: "Drama Show", date: "2025-04-21", venue: "Amphitheater" },
];

const AdminHome = () => {
  const [tabIndex, setTabIndex] = useState(0);

  const handleTabChange = (_, newValue) => {
    setTabIndex(newValue);
  };

  return (
    <Box sx={{ padding: "30px" }}>
      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={4}>
          <Card sx={{ height: "100%", textAlign: "center" }}>
            <CardContent>
              <Typography variant="h6">Students Registered</Typography>
              <Typography variant="h4">{students.length}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card sx={{ height: "100%", textAlign: "center" }}>
            <CardContent>
              <Typography variant="h6">Clubs Registered</Typography>
              <Typography variant="h4">{clubs.length}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card sx={{ height: "100%", textAlign: "center" }}>
            <CardContent>
              <Typography variant="h6">Events Registered</Typography>
              <Typography variant="h4">{events.length}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabs Section */}
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs value={tabIndex} onChange={handleTabChange}>
          <Tab label="Students" />
          <Tab label="Clubs" />
          <Tab label="Events" />
        </Tabs>
      </Box>

      {/* Tab Content */}
      <Box sx={{ mt: 3 }}>
        {/* Students Tab */}
        {tabIndex === 0 && (
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Year</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {students.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>{student.email}</TableCell>
                    <TableCell>{student.year}</TableCell>
                    <TableCell>
                      <Button size="small" color="primary">Edit</Button>
                      <Button size="small" color="error">Delete</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {/* Clubs Tab */}
        {tabIndex === 1 && (
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Club Name</TableCell>
                  <TableCell>President</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {clubs.map((club) => (
                  <TableRow key={club.id}>
                    <TableCell>{club.name}</TableCell>
                    <TableCell>{club.president}</TableCell>
                    <TableCell>
                      <Button size="small" color="primary">Edit</Button>
                      <Button size="small" color="error">Delete</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {/* Events Tab */}
        {tabIndex === 2 && (
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Event Name</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Venue</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {events.map((event) => (
                  <TableRow key={event.id}>
                    <TableCell>{event.name}</TableCell>
                    <TableCell>{event.date}</TableCell>
                    <TableCell>{event.venue}</TableCell>
                    <TableCell>
                      <Button size="small" color="primary">Edit</Button>
                      <Button size="small" color="error">Delete</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Box>
    </Box>
  );
};

export default AdminHome;
