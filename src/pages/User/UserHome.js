import React, { useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  TextField,
  MenuItem,
  Box,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material";

// Dummy data
const sampleEvents = [
  {
    id: 1,
    name: "Spring Fest",
    date: "2025-04-02",
    venue: "Lawn",
    price: 200,
    club: "Drama Club",
    image: "https://via.placeholder.com/300x200",
  },
  {
    id: 2,
    name: "Tech Talk",
    date: "2025-04-01",
    venue: "Amphitheater",
    price: 100,
    club: "Tech Club",
    image: "https://via.placeholder.com/300x200",
  },
  {
    id: 3,
    name: "Pool Party",
    date: "2025-04-05",
    venue: "Pool",
    price: 300,
    club: "Fun Club",
    image: "https://via.placeholder.com/300x200",
  },
  {
    id: 4,
    name: "League Finals",
    date: "2025-04-10",
    venue: "League",
    price: 250,
    club: "Sports Club",
    image: "https://via.placeholder.com/300x200",
  },
];

const venues = ["Lawn", "Amphitheater", "Pool", "League"];
const clubs = [...new Set(sampleEvents.map((e) => e.club))];

const UserHome = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [filterVenue, setFilterVenue] = useState("");
  const [filterClub, setFilterClub] = useState("");

  const filteredEvents = sampleEvents
    .filter((event) =>
      event.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((event) => (filterVenue ? event.venue === filterVenue : true))
    .filter((event) => (filterClub ? event.club === filterClub : true))
    .sort((a, b) => {
      if (sortBy === "priceAsc") return a.price - b.price;
      if (sortBy === "priceDesc") return b.price - a.price;
      if (sortBy === "dateAsc") return new Date(a.date) - new Date(b.date);
      if (sortBy === "dateDesc") return new Date(b.date) - new Date(a.date);
      return 0;
    });

  return (
    <Box sx={{ padding: "20px" }}>
      {/* Search & Filter Section */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          gap: "15px",
          flexWrap: "wrap",
          mb: 4,
        }}
      >
        <TextField
          variant="outlined"
          size="small"
          label="Search Events"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <FormControl size="small" sx={{ minWidth: 140 }}>
          <InputLabel>Sort By</InputLabel>
          <Select
            value={sortBy}
            label="Sort By"
            onChange={(e) => setSortBy(e.target.value)}
          >
            <MenuItem value="priceAsc">Price: Low to High</MenuItem>
            <MenuItem value="priceDesc">Price: High to Low</MenuItem>
            <MenuItem value="dateAsc">Date: Nearest First</MenuItem>
            <MenuItem value="dateDesc">Date: Latest First</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 140 }}>
          <InputLabel>Filter Club</InputLabel>
          <Select
            value={filterClub}
            label="Filter Club"
            onChange={(e) => setFilterClub(e.target.value)}
          >
            <MenuItem value="">All Clubs</MenuItem>
            {clubs.map((club) => (
              <MenuItem key={club} value={club}>
                {club}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 140 }}>
          <InputLabel>Filter Venue</InputLabel>
          <Select
            value={filterVenue}
            label="Filter Venue"
            onChange={(e) => setFilterVenue(e.target.value)}
          >
            <MenuItem value="">All Venues</MenuItem>
            {venues.map((venue) => (
              <MenuItem key={venue} value={venue}>
                {venue}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Event Cards */}
      <Grid container spacing={4}>
        {filteredEvents.map((event) => (
          <Grid item xs={12} sm={6} md={4} key={event.id}>
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <CardMedia
                component="img"
                height="200"
                image={event.image}
                alt={event.name}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6">{event.name}</Typography>
                <Typography>Date: {event.date}</Typography>
                <Typography>Venue: {event.venue}</Typography>
                <Typography>Price: ₹{event.price}</Typography>
                <Typography>Club: {event.club}</Typography>
              </CardContent>
              <Box sx={{ p: 2 }}>
                <Button variant="contained" fullWidth>
                  Purchase
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default UserHome;
