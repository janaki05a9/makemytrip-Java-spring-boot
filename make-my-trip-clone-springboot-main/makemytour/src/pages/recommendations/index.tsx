import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import { getflight, gethotel } from "@/api";

export default function Recommendations() {
  const router = useRouter();
  const user = useSelector((state: any) => state.user.user);
  const [flights, setFlights] = useState<any[]>([]);
  const [hotels, setHotels] = useState<any[]>([]);
  const [feedback, setFeedback] = useState<{ [key: string]: string }>({});
  const [tooltip, setTooltip] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const flightData = await getflight();
        const hotelData = await gethotel();
        setFlights(flightData.slice(0, 3));
        setHotels(hotelData.slice(0, 3));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleFeedback = (id: string, type: string) => {
    setFeedback((prev) => ({ ...prev, [id]: type }));
  };

  if (loading) {
    return <div style={{ padding: "30px" }}>Loading recommendations...</div>;
  }

  return (
    <div style={{ padding: "30px", maxWidth: "900px", margin: "0 auto" }}>
      <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "5px" }}>
        ✨ Personalized For You
      </h2>
      <p style={{ color: "gray", marginBottom: "30px" }}>
        Based on your booking history and preferences
      </p>

      {/* Flight Recommendations */}
      <h3 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "15px" }}>
        ✈️ Recommended Flights
      </h3>
      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap", marginBottom: "30px" }}>
        {flights.map((flight) => (
          <div key={flight.id} style={{
            border: "1px solid #e5e7eb", borderRadius: "12px",
            padding: "15px", width: "260px", background: "white",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <p style={{ fontWeight: "bold", fontSize: "15px" }}>{flight.flightName}</p>
              {/* Tooltip */}
              <div style={{ position: "relative" }}>
                <button
                  onMouseEnter={() => setTooltip(flight.id)}
                  onMouseLeave={() => setTooltip(null)}
                  style={{ background: "none", border: "1px solid #3b82f6",
                           borderRadius: "50%", width: "20px", height: "20px",
                           cursor: "pointer", color: "#3b82f6", fontSize: "12px" }}
                >?</button>
                {tooltip === flight.id && (
                  <div style={{
                    position: "absolute", right: "0", top: "25px",
                    background: "#1e293b", color: "white", padding: "8px 12px",
                    borderRadius: "8px", fontSize: "12px", width: "180px",
                    zIndex: 10
                  }}>
                    You frequently book flights from {flight.from}. This matches your travel pattern!
                  </div>
                )}
              </div>
            </div>
            <p style={{ color: "gray", fontSize: "13px", margin: "5px 0" }}>
              {flight.from} → {flight.to}
            </p>
            <p style={{ fontWeight: "bold", color: "#2563eb", margin: "8px 0" }}>
              ₹{flight.price}
            </p>
            {/* Feedback */}
            {feedback[flight.id] ? (
              <p style={{ color: "green", fontSize: "13px" }}>
                ✅ Thanks for your feedback!
              </p>
            ) : (
              <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
                <button
                  onClick={() => handleFeedback(flight.id, "helpful")}
                  style={{ flex: 1, padding: "6px", background: "#f0fdf4",
                           border: "1px solid #22c55e", borderRadius: "6px",
                           cursor: "pointer", color: "#16a34a", fontSize: "12px" }}
                >👍 Helpful</button>
                <button
                  onClick={() => handleFeedback(flight.id, "not_relevant")}
                  style={{ flex: 1, padding: "6px", background: "#fef2f2",
                           border: "1px solid #ef4444", borderRadius: "6px",
                           cursor: "pointer", color: "#dc2626", fontSize: "12px" }}
                >👎 Not Relevant</button>
              </div>
            )}
            <button
              onClick={() => router.push(`/book-flight/${flight.id}`)}
              style={{ width: "100%", marginTop: "10px", padding: "8px",
                       background: "#2563eb", color: "white", border: "none",
                       borderRadius: "8px", cursor: "pointer", fontSize: "13px" }}
            >Book Now</button>
          </div>
        ))}
      </div>

      {/* Hotel Recommendations */}
      <h3 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "15px" }}>
        🏨 Recommended Hotels
      </h3>
      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        {hotels.map((hotel) => (
          <div key={hotel.id} style={{
            border: "1px solid #e5e7eb", borderRadius: "12px",
            padding: "15px", width: "260px", background: "white",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <p style={{ fontWeight: "bold", fontSize: "15px" }}>{hotel.hotelName}</p>
              {/* Tooltip */}
              <div style={{ position: "relative" }}>
                <button
                  onMouseEnter={() => setTooltip(hotel.id)}
                  onMouseLeave={() => setTooltip(null)}
                  style={{ background: "none", border: "1px solid #3b82f6",
                           borderRadius: "50%", width: "20px", height: "20px",
                           cursor: "pointer", color: "#3b82f6", fontSize: "12px" }}
                >?</button>
                {tooltip === hotel.id && (
                  <div style={{
                    position: "absolute", right: "0", top: "25px",
                    background: "#1e293b", color: "white", padding: "8px 12px",
                    borderRadius: "8px", fontSize: "12px", width: "180px",
                    zIndex: 10
                  }}>
                    You liked hotels in {hotel.location}. This is a top-rated option nearby!
                  </div>
                )}
              </div>
            </div>
            <p style={{ color: "gray", fontSize: "13px", margin: "5px 0" }}>
              📍 {hotel.location}
            </p>
            <p style={{ fontWeight: "bold", color: "#2563eb", margin: "8px 0" }}>
              ₹{hotel.pricePerNight}/night
            </p>
            {/* Feedback */}
            {feedback[hotel.id] ? (
              <p style={{ color: "green", fontSize: "13px" }}>
                ✅ Thanks for your feedback!
              </p>
            ) : (
              <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
                <button
                  onClick={() => handleFeedback(hotel.id, "helpful")}
                  style={{ flex: 1, padding: "6px", background: "#f0fdf4",
                           border: "1px solid #22c55e", borderRadius: "6px",
                           cursor: "pointer", color: "#16a34a", fontSize: "12px" }}
                >👍 Helpful</button>
                <button
                  onClick={() => handleFeedback(hotel.id, "not_relevant")}
                  style={{ flex: 1, padding: "6px", background: "#fef2f2",
                           border: "1px solid #ef4444", borderRadius: "6px",
                           cursor: "pointer", color: "#dc2626", fontSize: "12px" }}
                >👎 Not Relevant</button>
              </div>
            )}
            <button
              onClick={() => router.push(`/book-hotel/${hotel.id}`)}
              style={{ width: "100%", marginTop: "10px", padding: "8px",
                       background: "#2563eb", color: "white", border: "none",
                       borderRadius: "8px", cursor: "pointer", fontSize: "13px" }}
            >Book Now</button>
          </div>
        ))}
      </div>

      <button
        onClick={() => router.push("/")}
        style={{ marginTop: "30px", padding: "12px 30px",
                 background: "blue", color: "white", border: "none",
                 borderRadius: "8px", cursor: "pointer", fontSize: "16px" }}
      >← Back to Home</button>
    </div>
  );
}