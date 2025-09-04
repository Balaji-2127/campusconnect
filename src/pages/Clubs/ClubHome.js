import React, { useState } from "react";
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Card,
  CardContent,
  Grid,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  MenuItem,
  Fab,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

// Dummy Ticket Purchase Count
const getRandomTicketCount = () => Math.floor(Math.random() * 100) + 1;

// Dummy venues
const venues = ["Lawn", "Amphitheater", "Pool", "League"];

// Dummy initial data
const initialEvents = {
  upcoming: [
    {
      id: 1,
      name: "Music Night",
      date: "2025-04-10",
      venue: "Lawn",
      price: 150,
      club: "Music Club",
      ticketCount: getRandomTicketCount(),
    },
    {
      id: 2,
      name: "Tech Quiz",
      date: "2025-04-14",
      venue: "Amphitheater",
      price: 100,
      club: "Tech Club",
      ticketCount: getRandomTicketCount(),
    },
  ],
  previous: [
    {
      id: 3,
      name: "Drama Show",
      date: "2025-03-25",
      venue: "League",
      price: 200,
      club: "Drama Club",
      ticketCount: getRandomTicketCount(),
    },
  ],
};

const ClubHome = () => {
  const [tabIndex, setTabIndex] = useState(0);
  const [events, setEvents] = useState(initialEvents);
  const [openDialog, setOpenDialog] = useState(false);

  const [newEvent, setNewEvent] = useState({
    name: "",
    date: "",
    price: "",
    venue: "",
    club: "Your Club",
  });

  const handleChange = (e) => {
    setNewEvent({ ...newEvent, [e.target.name]: e.target.value });
  };

  const handleAddEvent = () => {
    const newEventObj = {
      ...newEvent,
      id: Date.now(),
      ticketCount: getRandomTicketCount(),
    };
    setEvents((prev) => ({
      ...prev,
      upcoming: [...prev.upcoming, newEventObj],
    }));
    setOpenDialog(false);
    setNewEvent({
      name: "",
      date: "",
      price: "",
      venue: "",
      club: "Your Club",
    });
  };

  const renderEventCards = (eventList) =>
    eventList.map((event) => (
      <Grid item xs={12} sm={6} md={4} key={event.id}>
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 1 }}>
              {event.name}
            </Typography>
            <Typography>Date: {event.date}</Typography>
            <Typography>Venue: {event.venue}</Typography>
            <Typography>Price: ₹{event.price}</Typography>
            <Typography>Club: {event.club}</Typography>
            <Typography>Tickets Sold: {event.ticketCount}</Typography>
          </CardContent>
        </Card>
      </Grid>
    ));

  return (
    <Box sx={{ padding: "30px" }}>
      <Typography variant="h5" sx={{ mb: 3 }}>
        Club Dashboard
      </Typography>

      {/* Tabs */}
      <Tabs value={tabIndex} onChange={(e, newVal) => setTabIndex(newVal)}>
        <Tab label="Upcoming Events" />
        <Tab label="Previous Events" />
      </Tabs>

      {/* Upcoming Events Tab */}
      {tabIndex === 0 && (
        <Box sx={{ mt: 3, position: "relative" }}>
          <Grid container spacing={3}>
            {renderEventCards(events.upcoming)}
          </Grid>

          {/* Add Event Floating Button */}
          <Fab
            color="primary"
            sx={{ position: "fixed", bottom: 30, right: 30 }}
            onClick={() => setOpenDialog(true)}
          >
            <AddIcon />
          </Fab>
        </Box>
      )}

      {/* Previous Events Tab */}
      {tabIndex === 1 && (
        <Box sx={{ mt: 3 }}>
          <Grid container spacing={3}>
            {renderEventCards(events.previous)}
          </Grid>
        </Box>
      )}

      {/* Add Event Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Add New Event</DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
            <TextField
              label="Event Name"
              name="name"
              value={newEvent.name}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              label="Date"
              name="date"
              type="date"
              value={newEvent.date}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
            <TextField
              label="Ticket Price"
              name="price"
              type="number"
              value={newEvent.price}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              select
              label="Venue"
              name="venue"
              value={newEvent.venue}
              onChange={handleChange}
              fullWidth
            >
              {venues.map((v) => (
                <MenuItem key={v} value={v}>
                  {v}
                </MenuItem>
              ))}
            </TextField>
            <Button variant="contained" onClick={handleAddEvent}>
              Add Event
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default ClubHome;
