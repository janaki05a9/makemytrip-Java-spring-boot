import { useRouter } from "next/router";

const generatePriceHistory = (basePrice: number) => {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return months.map((month, index) => {
    let price = basePrice;
    if (index === 11 || index === 0) price = Math.round(basePrice * 1.2);
    else if (index === 4 || index === 5) price = Math.round(basePrice * 1.15);
    else if (index === 9 || index === 10) price = Math.round(basePrice * 1.1);
    else price = Math.round(basePrice * 0.95);
    return { month, price };
  });
};

export default function PriceHistory() {
  const router = useRouter();
  const { name, price } = router.query;
  const basePrice = Number(price) || 3500;
  const data = generatePriceHistory(basePrice);
  const maxPrice = Math.max(...data.map((d) => d.price));
  const minPrice = Math.min(...data.map((d) => d.price));

  return (
    <div style={{ padding: "30px", maxWidth: "900px", margin: "0 auto" }}>
      <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "5px" }}>
        📊 Price History
      </h2>
      <p style={{ color: "gray", marginBottom: "20px" }}>
        {name} — Price trend over 12 months
      </p>

      {/* Bar Chart */}
      <div style={{ background: "white", padding: "20px", borderRadius: "12px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: "8px",
                      height: "200px", padding: "10px 0" }}>
          {data.map((item, index) => {
            const heightPercent = ((item.price - minPrice) / (maxPrice - minPrice)) * 100;
            const barHeight = 40 + heightPercent * 0.6;
            const isHigh = item.price === maxPrice;
            const isLow = item.price === minPrice;
            return (
              <div key={index} style={{ flex: 1, display: "flex",
                                        flexDirection: "column", alignItems: "center" }}>
                <div style={{ fontSize: "9px", color: "gray", marginBottom: "4px" }}>
                  ₹{item.price}
                </div>
                <div style={{
                  width: "100%",
                  height: `${barHeight}%`,
                  backgroundColor: isHigh ? "#ef4444" : isLow ? "#22c55e" : "#3b82f6",
                  borderRadius: "4px 4px 0 0",
                }} />
                <div style={{ fontSize: "10px", marginTop: "4px", color: "gray" }}>
                  {item.month}
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div style={{ display: "flex", gap: "20px", marginTop: "15px",
                      justifyContent: "center", fontSize: "12px" }}>
          <span style={{ color: "#ef4444" }}>🔴 Highest Price</span>
          <span style={{ color: "#3b82f6" }}>🔵 Normal Price</span>
          <span style={{ color: "#22c55e" }}>🟢 Lowest Price</span>
        </div>
      </div>

      {/* Insight */}
      <div style={{ marginTop: "20px", padding: "15px", background: "#f0f4ff",
                    borderRadius: "8px" }}>
        <p style={{ fontWeight: "bold" }}>💡 Price Insight:</p>
        <p style={{ color: "gray", marginTop: "5px" }}>
          Prices are highest in December-January (holiday season) and
          May-June (summer peak). Best time to book is February-April
          for lowest prices.
        </p>
      </div>

      <button
        onClick={() => router.back()}
        style={{ marginTop: "20px", padding: "12px 30px",
                 backgroundColor: "blue", color: "white", border: "none",
                 borderRadius: "8px", cursor: "pointer", fontSize: "16px" }}
      >
        ← Go Back
      </button>
    </div>
  );
}