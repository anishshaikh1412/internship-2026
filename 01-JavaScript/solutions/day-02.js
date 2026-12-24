// Day 2 — Closures, callbacks and array iteration.
function makeBankAccount(openingBalance = 0) {
  let balance = openingBalance;
  return {
    deposit(amount) {
      if (!Number.isFinite(amount) || amount <= 0) throw new Error("Deposit must be positive");
      balance += amount;
      return balance;
    },
    withdraw(amount) {
      if (!Number.isFinite(amount) || amount <= 0 || amount > balance) throw new Error("Invalid withdrawal");
      balance -= amount;
      return balance;
    },
    getBalance: () => balance
  };
}

const account = makeBankAccount(500);
account.deposit(150);
account.withdraw(100);
console.log("Private account balance:", account.getBalance());

const products = [
  { id: 1, name: "Keyboard", price: 1200, category: "accessory", stock: 8 },
  { id: 2, name: "Laptop", price: 52000, category: "computer", stock: 3 },
  { id: 3, name: "Mouse", price: 650, category: "accessory", stock: 0 },
  { id: 4, name: "Monitor", price: 9500, category: "display", stock: 5 }
];

const inStockNames = products.filter((item) => item.stock > 0).map((item) => item.name);
const totalInventoryValue = products.reduce((sum, item) => sum + item.price * item.stock, 0);
const affordable = products.filter((item) => item.price < 10000);
const findById = (id) => products.find((item) => item.id === id) ?? null;

console.log({ inStockNames, totalInventoryValue, affordable, found: findById(2) });
