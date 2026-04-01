export const CATEGORIES = {
  housing:       { label: 'Housing',        color: '#6366f1', icon: 'LuHome' },
  food:          { label: 'Food & Dining',  color: '#f97316', icon: 'LuUtensilsCrossed' },
  transport:     { label: 'Transportation', color: '#06b6d4', icon: 'LuCar' },
  shopping:      { label: 'Shopping',       color: '#ec4899', icon: 'LuShoppingBag' },
  entertainment: { label: 'Entertainment',  color: '#8b5cf6', icon: 'LuGamepad2' },
  healthcare:    { label: 'Healthcare',     color: '#14b8a6', icon: 'LuHeart' },
  utilities:     { label: 'Utilities',      color: '#64748b', icon: 'LuZap' },
  education:     { label: 'Education',      color: '#3b82f6', icon: 'LuGraduationCap' },
  salary:        { label: 'Salary',         color: '#7eb88c', icon: 'LuBriefcase' },
  freelance:     { label: 'Freelance',      color: '#a3e635', icon: 'LuLaptop' },
};

let _id = 0;
const tx = (date, description, amount, category, type) => ({
  id: ++_id,
  date,
  description,
  amount,
  category,
  type,
});

export const initialTransactions = [
  /* ── October 2025 ───────────────────────────────── */
  tx('2025-10-01', 'Monthly Salary',          5500,   'salary',        'income'),
  tx('2025-10-01', 'Apartment Rent',          1500,   'housing',       'expense'),
  tx('2025-10-03', 'Whole Foods Groceries',    280,   'food',          'expense'),
  tx('2025-10-05', 'Italian Restaurant',       120,   'food',          'expense'),
  tx('2025-10-07', 'Shell Gas Station',         65,   'transport',     'expense'),
  tx('2025-10-10', 'Electric Bill',             95,   'utilities',     'expense'),
  tx('2025-10-12', 'Netflix Subscription',      15.99, 'entertainment','expense'),
  tx('2025-10-15', 'Amazon — Headphones',      180,   'shopping',      'expense'),
  tx('2025-10-18', 'General Practitioner',     150,   'healthcare',    'expense'),
  tx('2025-10-22', 'Barnes & Noble Books',      45,   'education',     'expense'),

  /* ── November 2025 ──────────────────────────────── */
  tx('2025-11-01', 'Monthly Salary',          5500,   'salary',        'income'),
  tx('2025-11-05', 'Freelance Web Project',   1200,   'freelance',     'income'),
  tx('2025-11-01', 'Apartment Rent',          1500,   'housing',       'expense'),
  tx('2025-11-03', 'Trader Joe\'s Groceries',  310,   'food',          'expense'),
  tx('2025-11-08', 'Sushi Dinner with Friends', 95,   'food',          'expense'),
  tx('2025-11-02', 'Monthly Train Pass',       120,   'transport',     'expense'),
  tx('2025-11-10', 'Water & Sewage Bill',       45,   'utilities',     'expense'),
  tx('2025-11-05', 'Gym Membership',            50,   'healthcare',    'expense'),
  tx('2025-11-14', 'Winter Jacket — Uniqlo',   220,   'shopping',      'expense'),
  tx('2025-11-18', 'Jazz Concert Tickets',      85,   'entertainment', 'expense'),
  tx('2025-11-22', 'CVS Pharmacy',              35,   'healthcare',    'expense'),

  /* ── December 2025 ──────────────────────────────── */
  tx('2025-12-01', 'Monthly Salary',          5500,   'salary',        'income'),
  tx('2025-12-15', 'Year-End Performance Bonus', 2000, 'salary',       'income'),
  tx('2025-12-01', 'Apartment Rent',          1500,   'housing',       'expense'),
  tx('2025-12-04', 'Costco Groceries',         350,   'food',          'expense'),
  tx('2025-12-24', 'Christmas Eve Dinner',     180,   'food',          'expense'),
  tx('2025-12-12', 'Uber Rides (×4)',           75,   'transport',     'expense'),
  tx('2025-12-10', 'Electric Bill — Winter',   110,   'utilities',     'expense'),
  tx('2025-12-20', 'Holiday Gifts — Family',   450,   'shopping',      'expense'),
  tx('2025-12-16', 'AMC Movie Night',           40,   'entertainment', 'expense'),
  tx('2025-12-08', 'Dental Cleaning',          200,   'healthcare',    'expense'),

  /* ── January 2026 ───────────────────────────────── */
  tx('2026-01-01', 'Monthly Salary',          5500,   'salary',        'income'),
  tx('2026-01-01', 'Apartment Rent',          1500,   'housing',       'expense'),
  tx('2026-01-05', 'Safeway Groceries',        290,   'food',          'expense'),
  tx('2026-01-08', 'Starbucks (Weekly)',        65,   'food',          'expense'),
  tx('2026-01-10', 'BP Gas Station',            70,   'transport',     'expense'),
  tx('2026-01-12', 'Comcast Internet',          60,   'utilities',     'expense'),
  tx('2026-01-05', 'Gym Membership Renewal',    50,   'healthcare',    'expense'),
  tx('2026-01-15', 'Winter Boots — Nordstrom', 310,   'shopping',      'expense'),
  tx('2026-01-20', 'Steam — New Releases',      60,   'entertainment', 'expense'),
  tx('2026-01-22', 'Flu Medication — Walgreens', 25,  'healthcare',    'expense'),
  tx('2026-01-25', 'Coursera Machine Learning', 199,  'education',     'expense'),

  /* ── February 2026 ──────────────────────────────── */
  tx('2026-02-01', 'Monthly Salary',          5500,   'salary',        'income'),
  tx('2026-02-10', 'Freelance Design Work',    800,   'freelance',     'income'),
  tx('2026-02-01', 'Apartment Rent',          1500,   'housing',       'expense'),
  tx('2026-02-04', 'Whole Foods Groceries',    275,   'food',          'expense'),
  tx('2026-02-14', 'Valentine\'s Day Dinner',  150,   'food',          'expense'),
  tx('2026-02-03', 'Metro Transit Card',        95,   'transport',     'expense'),
  tx('2026-02-12', 'T-Mobile Phone Bill',       85,   'utilities',     'expense'),
  tx('2026-02-18', 'Powell\'s Bookstore',       55,   'education',     'expense'),
  tx('2026-02-08', 'Hulu + Disney+ Bundle',    30,   'entertainment', 'expense'),
  tx('2026-02-20', 'Annual Health Checkup',    175,   'healthcare',    'expense'),

  /* ── March 2026 ─────────────────────────────────── */
  tx('2026-03-01', 'Monthly Salary',          5500,   'salary',        'income'),
  tx('2026-03-01', 'Apartment Rent',          1500,   'housing',       'expense'),
  tx('2026-03-05', 'Kroger Groceries',         320,   'food',          'expense'),
  tx('2026-03-10', 'Client Lunch Meetings',    110,   'food',          'expense'),
  tx('2026-03-08', 'Chevron Gas',               80,   'transport',     'expense'),
  tx('2026-03-12', 'Electric Bill — Spring',   100,   'utilities',     'expense'),
  tx('2026-03-15', 'Nike Running Shoes',       195,   'shopping',      'expense'),
  tx('2026-03-18', 'Blick Art Supplies',        75,   'shopping',      'expense'),
  tx('2026-03-20', 'CVS Pharmacy Refill',       40,   'healthcare',    'expense'),
  tx('2026-03-22', 'PetSmart — Cat Supplies',   90,   'shopping',      'expense'),
];
