export const getDynamicPrice = (basePrice: number): {
  finalPrice: number;
  reason: string;
  increase: number;
} => {
  const today = new Date();
  const month = today.getMonth() + 1;
  const day = today.getDate();

  // Peak season — December, January (holidays)
  if (month === 12 || month === 1) {
    const increase = Math.round(basePrice * 0.2);
    return {
      finalPrice: basePrice + increase,
      reason: "Holiday Season (+20%)",
      increase: 20,
    };
  }

  // Summer peak — May, June
  if (month === 5 || month === 6) {
    const increase = Math.round(basePrice * 0.15);
    return {
      finalPrice: basePrice + increase,
      reason: "Summer Peak Season (+15%)",
      increase: 15,
    };
  }

  // Weekend pricing
  const dayOfWeek = today.getDay();
  if (dayOfWeek === 0 || dayOfWeek === 6) {
    const increase = Math.round(basePrice * 0.1);
    return {
      finalPrice: basePrice + increase,
      reason: "Weekend Pricing (+10%)",
      increase: 10,
    };
  }

  // Normal pricing
  return {
    finalPrice: basePrice,
    reason: "Standard Price",
    increase: 0,
  };
};