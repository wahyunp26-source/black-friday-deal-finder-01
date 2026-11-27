// The "Really a deal?" signal. Every deal gets one of three verdicts from two numbers a shopper
// can check: how deep the cut is (percent off the usual price) and how much money it actually
// saves. Deep percentage cuts on real list prices are what Black Friday is for; shallow cuts on
// expensive items are how stores fake a sale, so a big dollar saving can rescue a mid-range
// percentage, but a small percentage on a small saving never earns a flame.

export const VERDICTS = {
  real: { key: "real", label: "REAL DEAL", icon: "🔥", blurb: "A genuine Black Friday price" },
  good: { key: "good", label: "GOOD DEAL", icon: "👍", blurb: "A solid saving, worth taking" },
  meh: { key: "meh", label: "MEH", icon: "🤷", blurb: "A routine price wearing a sale costume" },
};

export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function amountSaved(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

// The verdict rule, kept deliberately simple so any shopper can re-check it from the two prices
// on the card: 45%+ off is a real deal; 30%+ off, or 20%+ off that also saves $100 or more, is a
// good deal; anything shallower is meh, however the store dresses it up.
export function verdictFor(deal) {
  const pct = discountPct(deal);
  const saved = amountSaved(deal);
  if (pct >= 45) return VERDICTS.real;
  if (pct >= 30) return VERDICTS.good;
  if (pct >= 20 && saved >= 100) return VERDICTS.good;
  return VERDICTS.meh;
}

export function verdictReason(deal) {
  const pct = discountPct(deal);
  const saved = amountSaved(deal);
  const verdict = verdictFor(deal);
  if (verdict.key === "real") {
    return `${pct}% off the usual price — deep enough that no ordinary sale week matches it; cuts like this are what Black Friday is for.`;
  }
  if (verdict.key === "good" && pct < 30) {
    return `${pct}% off, but it still takes $${Math.round(saved)} off the usual price — real money saved.`;
  }
  if (verdict.key === "good") {
    return `${pct}% off the usual price — a proper saving, if not the deepest of the day.`;
  }
  return `Only ${pct}% off the usual price — this store runs prices like this outside Black Friday too.`;
}
