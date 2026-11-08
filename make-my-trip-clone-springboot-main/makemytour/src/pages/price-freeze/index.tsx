import { useState } from "react";
import { useRouter } from "next/router";

export default function PriceFreeze() {
  const router = useRouter();
  const { name, price } = router.query;
  const [frozen, setFrozen] = useState(false);
  const [freezeTime, setFreezeTime] = useState("");

  const handleFreeze = () => {
    const now = new Date();
    const expiry = new Date(now.getTime() + 24 * 60 * 60 * 1000); // 24 hours
    setFreezeTime(expiry.toLocaleString());
    setFrozen(true);
    localStorage.setItem("frozenPrice", JSON.stringify({
      name,
      price,
      expiry: expiry.toISOString(),
    }));
  };

  return (
    <div style={{ padding: "30px", maxWidth: "600px", margin: "0 auto" }}>
      <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "5px" }}>
        Price Freeze
      </h2>
      <p style={{ color: "gray", marginBottom: "20px" }}>
        Lock in today's price for 24 hours
      </p>

      <div style={{ background: "white", padding: "25px", borderRadius: "12px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)", marginBottom: "20px" }}>
        <p style={{ fontSize: "18px", fontWeight: "bold" }}>{name}</p>
        <p style={{ fontSize: "28px", fontWeight: "bold", color: "blue",
                    margin: "10px 0" }}>₹{price}</p>

        {!frozen ? (
          <>
            <p style={{ color: "gray", marginBottom: "20px" }}>
              🔒 Freeze this price for 24 hours. If the price goes up,
              you still pay this amount.
            </p>
            <button
              onClick={handleFreeze}
              style={{ width: "100%", padding: "14px", backgroundColor: "blue",
                       color: "white", border: "none", borderRadius: "8px",
                       cursor: "pointer", fontSize: "16px", fontWeight: "bold" }}
            >
              🔒 FREEZE THIS PRICE
            </button>
          </>
        ) : (
          <div style={{ background: "#f0fff4", padding: "20px",
                        borderRadius: "8px", textAlign: "center" }}>
            <p style={{ fontSize: "24px" }}>✅</p>
            <p style={{ fontWeight: "bold", color: "green", fontSize: "18px" }}>
              Price Frozen Successfully!
            </p>
            <p style={{ color: "gray", marginTop: "10px" }}>
              Your price of <strong>₹{price}</strong> is locked until:
            </p>
            <p style={{ fontWeight: "bold", marginTop: "5px" }}>{freezeTime}</p>
          </div>
        )}
      </div>

      <button
        onClick={() => router.back()}
        style={{ padding: "12px 30px", backgroundColor: "gray",
                 color: "white", border: "none", borderRadius: "8px",
                 cursor: "pointer", fontSize: "16px" }}
      >
        ← Go Back
      </button>
    </div>
  );
}