import type { Transaction } from "../types/index";

// helper to generate id
let id = 1;
const t = (
  title: string,
  amount: number,
  date: string,
  category: any,
  type: "income" | "expense"
): Transaction => ({
  id: `t${id++}`,
  title,
  amount,
  date,
  category,
  type,
});

export const seedTransactions: Transaction[] = [

  // ===== FEB 2026 =====
  t("Salary Feb", 120000, "2026-02-01", "Salary", "income"),
  t("Freelance Work", 20000, "2026-02-05", "Freelance", "income"),
  t("Dividend", 3000, "2026-02-10", "Investment", "income"),

  t("Groceries", -2800, "2026-02-02", "Food & Dining", "expense"),
  t("Restaurant", -1500, "2026-02-04", "Food & Dining", "expense"),
  t("Amazon Shopping", -8000, "2026-02-07", "Shopping", "expense"),
  t("Flipkart Order", -4000, "2026-02-09", "Shopping", "expense"),
  t("Electricity Bill", -2200, "2026-02-06", "Utilities", "expense"),
  t("Internet Bill", -1200, "2026-02-08", "Utilities", "expense"),
  t("Cab Ride", -500, "2026-02-03", "Travel", "expense"),
  t("Train Ticket", -2000, "2026-02-12", "Travel", "expense"),
  t("Movie", -500, "2026-02-11", "Entertainment", "expense"),
  t("Netflix", -649, "2026-02-01", "Entertainment", "expense"),

  // ===== MARCH 2026 =====
  t("Salary March", 125000, "2026-03-01", "Salary", "income"),
  t("Freelance UI", 25000, "2026-03-06", "Freelance", "income"),
  t("Dividend", 4200, "2026-03-15", "Investment", "income"),

  t("Groceries", -3200, "2026-03-02", "Food & Dining", "expense"),
  t("Dining Out", -1800, "2026-03-05", "Food & Dining", "expense"),
  t("Zomato", -900, "2026-03-08", "Food & Dining", "expense"),

  t("Shopping Clothes", -6000, "2026-03-10", "Shopping", "expense"),
  t("Electronics", -12000, "2026-03-12", "Shopping", "expense"),

  t("Electricity Bill", -2400, "2026-03-05", "Utilities", "expense"),
  t("Water Bill", -800, "2026-03-06", "Utilities", "expense"),

  t("Flight Ticket", -8500, "2026-03-18", "Travel", "expense"),
  t("Uber", -600, "2026-03-09", "Travel", "expense"),

  t("Spotify", -199, "2026-03-02", "Entertainment", "expense"),
  t("Movies", -700, "2026-03-20", "Entertainment", "expense"),

  t("Mutual Fund SIP", -10000, "2026-03-15", "Investment", "expense"),

  // ===== APRIL 2026 =====
  t("Salary April", 125000, "2026-04-01", "Salary", "income"),
  t("Freelance Backend", 28000, "2026-04-10", "Freelance", "income"),
  t("Bonus", 25000, "2026-04-25", "Salary", "income"),
  t("Dividend", 5200, "2026-04-20", "Investment", "income"),

  t("Groceries", -3500, "2026-04-03", "Food & Dining", "expense"),
  t("Swiggy", -1200, "2026-04-05", "Food & Dining", "expense"),
  t("Restaurant", -1800, "2026-04-08", "Food & Dining", "expense"),

  t("Amazon Order", -15000, "2026-04-07", "Shopping", "expense"),
  t("Clothes", -4000, "2026-04-12", "Shopping", "expense"),
  t("Headphones", -2500, "2026-04-18", "Shopping", "expense"),

  t("Electricity", -2600, "2026-04-05", "Utilities", "expense"),
  t("Internet", -1200, "2026-04-06", "Utilities", "expense"),

  t("Trip", -9000, "2026-04-15", "Travel", "expense"),
  t("Fuel", -1500, "2026-04-17", "Travel", "expense"),

  t("Netflix", -649, "2026-04-01", "Entertainment", "expense"),
  t("Gaming", -1500, "2026-04-22", "Entertainment", "expense"),

  t("Stock Buy", -15000, "2026-04-12", "Investment", "expense"),
];

export default seedTransactions;
