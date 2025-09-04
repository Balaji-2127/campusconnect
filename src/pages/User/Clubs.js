import React, { useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  TextField,
  Box,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  CardActionArea,
} from "@mui/material";

// Dummy Data
const dummyClubs = [
  {
    id: 1,
    name: "Drama Club",
    description: "Bringing stories to life on stage with creativity and flair.",
    image: "https://via.placeholder.com/300x200",
    established: 2015,
    president: "Ayaan Khan (BA English)",
  },
  {
    id: 2,
    name: "Tech Club",
    description: "A hub for innovation, coding, and cutting-edge tech projects.",
    image: "https://via.placeholder.com/300x200",
    established: 2018,
    president: "Riya Mehta (B.Tech CSE)",
  },
  {
    id: 3,
    name: "Photography Club",
    description: "Capturing campus life through the lens.",
    image: "https://via.placeholder.com/300x200",
    established: 2014,
    president: "Ishaan Kapoor (B.Des)",
  },
  {
    id: 4,
    name: "Literary Club",
    description: "Celebrating the power of words and literature.",
    image: "https://via.placeholder.com/300x200",
    established: 2012,
    president: "Meera Joshi (BA English)",
  },
  {
    id: 5,
    name: "Music Club",
    description: "For lovers of melody, rhythm, and performance.",
    image: "https://via.placeholder.com/300x200",
    established: 2011,
    president: "Arjun Verma (BA Music)",
  },
  {
    id: 6,
    name: "Fine Arts Club",
    description: "Promoting visual creativity and artistic expression.",
    image: "https://via.placeholder.com/300x200",
    established: 2013,
    president: "Tanya Singh (BFA)",
  },
  {
    id: 7,
    name: "Sports Club",
    description: "Encouraging competitive spirit and physical fitness.",
    image: "https://via.placeholder.com/300x200",
    established: 2009,
    president: "Karan Thakur (BPEd)",
  },
  {
    id: 8,
    name: "Dance Club",
    description: "Expressing energy and emotions through dance.",
    image: "https://via.placeholder.com/300x200",
    established: 2017,
    president: "Sneha Roy (BA Dance)",
  },
  {
    id: 9,
    name: "Eco Club",
    description: "Creating awareness and action on environmental issues.",
    image: "https://via.placeholder.com/300x200",
    established: 2016,
    president: "Neel Shah (B.Sc. Environmental Science)",
  },
  {
    id: 10,
    name: "Entrepreneurship Cell",
    description: "Inspiring future founders and innovators.",
    image: "https://via.placeholder.com/300x200",
    established: 2020,
    president: "Anjali Reddy (MBA)",
  },
];

const Clubs = () => {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");

  const filteredClubs = dummyClubs
    .filter((club) =>
      club.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "az") return a.name.localeCompare(b.name);
      if (sortBy === "za") return b.name.localeCompare(a.name);
      return 0;
    });

  return (
    <Box sx={{ padding: "20px" }}>
      {/* Filters */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          gap: 2,
          mb: 4,
          flexWrap: "wrap",
        }}
      >
        <TextField
          label="Search Club"
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <InputLabel>Sort</InputLabel>
          <Select
            value={sortBy}
            label="Sort"
            onChange={(e) => setSortBy(e.target.value)}
          >
            <MenuItem value="">None</MenuItem>
            <MenuItem value="az">A-Z</MenuItem>
            <MenuItem value="za">Z-A</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Club Cards */}
      <Grid container spacing={3}>
        {filteredClubs.map((club) => (
          <Grid item xs={12} sm={6} md={4} key={club.id}>
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                position: "relative",
                overflow: "hidden",
                transition: "0.3s",
                "&:hover .hoverInfo": { opacity: 1 },
              }}
            >
              <CardActionArea sx={{ height: "100%" }}>
                <CardMedia
                  component="img"
                  height="180"
                  image={club.image}
                  alt={club.name}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    {club.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {club.description}
                  </Typography>
                </CardContent>

                {/* Hover Overlay */}
                <Box
                  className="hoverInfo"
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    bgcolor: "rgba(0,0,0,0.75)",
                    color: "white",
                    opacity: 0,
                    transition: "0.3s ease",
                    padding: 2,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    textAlign: "center",
                  }}
                >
                  <Typography variant="body1" sx={{ mb: 1 }}>
                    <strong>Established:</strong> {club.established}
                  </Typography>
                  <Typography variant="body1">
                    <strong>President:</strong> {club.president}
                  </Typography>
                </Box>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Clubs;
