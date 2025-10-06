import axios from "axios";

// Example API endpoint (replace with real API if available)
const API_URL = "https://api.example.com/trains";

export const fetchTrains = async () => {
  // Simulate API call
  return [
    { id: 1, name: "Express A", from: "City1", to: "City2", price: 1200 },
    { id: 2, name: "Express B", from: "City3", to: "City4", price: 900 },
    { id: 3, name: "Express C", from: "City1", to: "City4", price: 1500 },
  ];
};
