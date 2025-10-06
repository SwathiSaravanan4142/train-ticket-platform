import { useEffect, useState } from "react";
import { fetchTrains } from "../api/trains";
import TrainCard from "../components/TrainCard";

const Home = ({ addToCart, addToWishlist }) => {
  const [trains, setTrains] = useState([]);

  useEffect(() => {
    fetchTrains().then(setTrains);
  }, []);

  return (
    <div>
      <h1>Available Trains</h1>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {trains.map(train => (
          <TrainCard
            key={train.id}
            train={train}
            addToCart={addToCart}
            addToWishlist={addToWishlist}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
