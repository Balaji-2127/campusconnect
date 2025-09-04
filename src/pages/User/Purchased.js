import React, { useState } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  TextField,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
} from "@mui/material";

// Dummy purchase history data
const ticketHistory = [
  { id: 1, club: "Drama Club", date: "2025-03-20", venue: "Lawn" },
  { id: 2, club: "Tech Club", date: "2025-03-25", venue: "Amphitheater" },
  { id: 3, club: "Music Club", date: "2025-03-28", venue: "Pool" },
  { id: 4, club: "Dance Club", date: "2025-03-30", venue: "League" },
  { id: 5, club: "Eco Club", date: "2025-04-02", venue: "Lawn" },
  { id: 6, club: "Photography Club", date: "2025-04-05", venue: "Amphitheater" },
  { id: 7, club: "Literary Club", date: "2025-04-06", venue: "League" },
  { id: 8, club: "Fine Arts Club", date: "2025-04-08", venue: "Pool" },
  { id: 9, club: "Entrepreneurship Cell", date: "2025-04-09", venue: "Lawn" },
  { id: 10, club: "Sports Club", date: "2025-04-10", venue: "League" },
  { id: 11, club: "Drama Club", date: "2025-04-12", venue: "Amphitheater" },
  { id: 12, club: "Tech Club", date: "2025-04-15", venue: "Pool" },
];

const Purchased = () => {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  const filtered = ticketHistory
    .filter((item) =>
      item.club.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === "dateAsc") return new Date(a.date) - new Date(b.date);
      if (sort === "dateDesc") return new Date(b.date) - new Date(a.date);
      return 0;
    });

  return (
    <Box sx={{ padding: "20px" }}>
      {/* Filters */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          flexWrap: "wrap",
          gap: 2,
          mb: 4,
        }}
      >
        <TextField
          label="Search by Club"
          size="small"
          variant="outlined"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Sort by Date</InputLabel>
          <Select
            value={sort}
            label="Sort by Date"
            onChange={(e) => setSort(e.target.value)}
          >
            <MenuItem value="">None</MenuItem>
            <MenuItem value="dateAsc">Date: Oldest First</MenuItem>
            <MenuItem value="dateDesc">Date: Newest First</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Grid Display */}
      <Grid container spacing={3}>
        {filtered.map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item.id}>
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                padding: 2,
                textAlign: "center",
              }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ mb: 1 }}>
                  {item.club}
                </Typography>
                <Typography variant="body2" sx={{ mb: 0.5 }}>
                  <strong>Date:</strong> {item.date}
                </Typography>
                <Typography variant="body2">
                  <strong>Venue:</strong> {item.venue}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Purchased;
