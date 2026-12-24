// Day 5 — modern syntax, JSON, reduce, immutable sorting and storage helpers.
const user = { name: "Asha", profile: { city: "Vadodara" }, points: 0 };
const city = user.profile?.city ?? "Unknown city";
const fallbackPoints = user.points ?? 100; // preserves a legitimate zero
const products = [
  { name: "Notebook", price: 50, quantity: 3 },
  { name: "Pen", price: 10, quantity: 5 }
];
const cartTotal = products.reduce((sum, item) => sum + item.price * item.quantity, 0);
const json = JSON.stringify(products);
const restoredProducts = JSON.parse(json);
const prices = [300, 100, 200];
const sortedPrices = [...prices].sort((a, b) => a - b);

function saveJson(storage, key, value) {
  storage.setItem(key, JSON.stringify(value));
}
function loadJson(storage, key, fallback = []) {
  try {
    const raw = storage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

console.log({ city, fallbackPoints, cartTotal, restoredProducts, sortedPrices, originalPrices: prices });
// In Node.js, pass a browser Storage object to saveJson/loadJson when available.
if (typeof localStorage !== "undefined") {
  saveJson(localStorage, "internship-demo-products", products);
  console.log("Stored products:", loadJson(localStorage, "internship-demo-products"));
}
