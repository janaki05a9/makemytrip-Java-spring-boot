import { useState } from "react";
import { useRouter } from "next/router";

const roomTypes = [
  {
    id: "standard",
    name: "Standard Room",
    price: 4863,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400",
    description: "Comfortable room for 2 adults",
    amenities: ["WiFi", "TV", "AC"],
  },
  {
    id: "deluxe",
    name: "Deluxe Room",
    price: 7500,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400",
    description: "Spacious room with city view",
    amenities: ["WiFi", "TV", "AC", "Mini Bar", "Balcony"],
  },
  {
    id: "suite",
    name: "Suite",
    price: 12000,
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=400",
    description: "Luxury suite with ocean view",
    amenities: ["WiFi", "TV", "AC", "Mini Bar", "Jacuzzi", "Butler Service"],
  },
];

export default function RoomSelection() {
  const router = useRouter();
  const { hotelId, hotelName } = router.query;
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);

  const handleBook = () => {
    if (!selectedRoom) {
      alert("Please select a room first!");
      return;
    }
    alert(`Room "${selectedRoom}" booked successfully!`);
    router.push(`/book-hotel/${hotelId}`);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
      <h2>Select Your Room</h2>
      <p>Hotel: {hotelName}</p>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {roomTypes.map((room) => (
          <div
            key={room.id}
            onClick={() => setSelectedRoom(room.name)}
            style={{
              border: selectedRoom === room.name
                ? "3px solid blue"
                : "1px solid #ccc",
              borderRadius: "10px",
              padding: "15px",
              width: "260px",
              cursor: "pointer",
            }}
          >
            <img
              src={room.image}
              alt={room.name}
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <h3>{room.name}</h3>
            <p>{room.description}</p>
            <p><strong>₹{room.price}/night</strong></p>
            <p>Amenities: {room.amenities.join(", ")}</p>
          </div>
        ))}
      </div>

      <button
        onClick={handleBook}
        style={{
          marginTop: "20px",
          padding: "12px 30px",
          backgroundColor: "blue",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        BOOK SELECTED ROOM
      </button>
    </div>
  );
}