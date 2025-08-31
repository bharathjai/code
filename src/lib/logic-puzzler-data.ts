
export type Puzzle = {
  id: number;
  instruction: string;
  shuffled: string[];
  correct: string[];
};

export const puzzles: Puzzle[] = [
  {
    id: 1,
    instruction: "Write a function to find the sum of all even numbers in a list.",
    shuffled: [
      "  if num % 2 == 0:",
      "def sum_evens(numbers):",
      "  return total",
      "    total += num",
      "  total = 0",
      "  for num in numbers:",
    ],
    correct: [
      "def sum_evens(numbers):",
      "  total = 0",
      "  for num in numbers:",
      "    if num % 2 == 0:",
      "      total += num",
      "  return total",
    ],
  },
  {
    id: 2,
    instruction: "Create a function to check if a string is a palindrome.",
    shuffled: [
      "  return s == s[::-1]",
      "def is_palindrome(s):",
    ],
    correct: [
      "def is_palindrome(s):",
      "  return s == s[::-1]",
    ],
  },
  {
    id: 3,
    instruction: "Implement a function to calculate the factorial of a number.",
    shuffled: [
      "  result = 1",
      "  for i in range(1, n + 1):",
      "def factorial(n):",
      "  return result",
      "    result *= i",
    ],
    correct: [
      "def factorial(n):",
      "  result = 1",
      "  for i in range(1, n + 1):",
      "    result *= i",
      "  return result",
    ],
  },
  {
    id: 4,
    instruction: "Write a simple function to find the maximum value in a list.",
    shuffled: [
      "def find_max(items):",
      "  return max_val",
      "    if item > max_val:",
      "  for item in items:",
      "      max_val = item",
      "  max_val = items[0]",
    ],
    correct: [
      "def find_max(items):",
      "  max_val = items[0]",
      "  for item in items:",
      "    if item > max_val:",
      "      max_val = item",
      "  return max_val",
    ],
  },
];
