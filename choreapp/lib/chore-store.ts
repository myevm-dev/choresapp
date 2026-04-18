// Types and mock data for the chore tracking app

export type UserRole = "parent" | "kid";

export interface FamilyMember {
  id: string;
  name: string;
  avatar: string;
  role: UserRole;
  points: number;
}

export type RewardType = "points" | "cash";

export interface Chore {
  id: string;
  title: string;
  description?: string;
  rewardType: RewardType;
  rewardValue: number; // Points amount or cash value in dollars
  assignedTo: string[]; // Kid IDs
  daysOfWeek: number[]; // 0 = Sunday, 1 = Monday, etc.
  icon: string;
}

export type CompletionStatus = "pending" | "approved";

export interface ChoreCompletion {
  id: string;
  choreId: string;
  kidId: string;
  date: string; // YYYY-MM-DD
  completedAt: string;
  status: CompletionStatus;
}

export interface Prize {
  id: string;
  name: string;
  description?: string;
  pointsCost: number;
  image: string;
  quantity: number; // -1 for unlimited
}

export interface Redemption {
  id: string;
  prizeId: string;
  kidId: string;
  redeemedAt: string;
  fulfilled: boolean;
}

// Mock family members
export const DEFAULT_FAMILY: FamilyMember[] = [
  { id: "parent-1", name: "Mom", avatar: "👩", role: "parent", points: 0 },
  { id: "parent-2", name: "Dad", avatar: "👨", role: "parent", points: 0 },
  { id: "kid-1", name: "Emma", avatar: "👧", role: "kid", points: 150 },
  { id: "kid-2", name: "Liam", avatar: "👦", role: "kid", points: 85 },
];

// Mock chores
export const DEFAULT_CHORES: Chore[] = [
  {
    id: "chore-1",
    title: "Make Your Bed",
    description: "Straighten sheets and arrange pillows",
    rewardType: "points",
    rewardValue: 5,
    assignedTo: ["kid-1", "kid-2"],
    daysOfWeek: [1, 2, 3, 4, 5], // Weekdays
    icon: "🛏️",
  },
  {
    id: "chore-2",
    title: "Brush Teeth",
    description: "Morning and night",
    rewardType: "points",
    rewardValue: 3,
    assignedTo: ["kid-1", "kid-2"],
    daysOfWeek: [0, 1, 2, 3, 4, 5, 6], // Every day
    icon: "🪥",
  },
  {
    id: "chore-3",
    title: "Set the Table",
    description: "Place mats, plates, and utensils",
    rewardType: "points",
    rewardValue: 10,
    assignedTo: ["kid-1"],
    daysOfWeek: [0, 1, 2, 3, 4, 5, 6],
    icon: "🍽️",
  },
  {
    id: "chore-4",
    title: "Feed the Dog",
    description: "One scoop of food, fresh water",
    rewardType: "points",
    rewardValue: 8,
    assignedTo: ["kid-2"],
    daysOfWeek: [0, 1, 2, 3, 4, 5, 6],
    icon: "🐕",
  },
  {
    id: "chore-5",
    title: "Take Out Trash",
    description: "Empty kitchen and bathroom bins",
    rewardType: "cash",
    rewardValue: 1.0,
    assignedTo: ["kid-1", "kid-2"],
    daysOfWeek: [2, 5], // Tuesday and Friday
    icon: "🗑️",
  },
  {
    id: "chore-6",
    title: "Clean Room",
    description: "Pick up toys, organize desk",
    rewardType: "cash",
    rewardValue: 2.0,
    assignedTo: ["kid-1", "kid-2"],
    daysOfWeek: [6], // Saturday
    icon: "🧹",
  },
];

// Mock prizes
export const DEFAULT_PRIZES: Prize[] = [
  {
    id: "prize-1",
    name: "Extra Screen Time",
    description: "30 minutes of extra screen time",
    pointsCost: 25,
    image: "📱",
    quantity: -1,
  },
  {
    id: "prize-2",
    name: "Pick Dinner",
    description: "Choose what's for dinner tonight",
    pointsCost: 40,
    image: "🍕",
    quantity: -1,
  },
  {
    id: "prize-3",
    name: "Movie Night Choice",
    description: "Pick the family movie",
    pointsCost: 50,
    image: "🎬",
    quantity: -1,
  },
  {
    id: "prize-4",
    name: "Ice Cream Trip",
    description: "Trip to the ice cream shop",
    pointsCost: 100,
    image: "🍦",
    quantity: -1,
  },
  {
    id: "prize-5",
    name: "New Toy (Small)",
    description: "A small toy of your choice ($10 value)",
    pointsCost: 200,
    image: "🎮",
    quantity: -1,
  },
  {
    id: "prize-6",
    name: "Stay Up Late",
    description: "Stay up 1 hour past bedtime",
    pointsCost: 75,
    image: "🌙",
    quantity: -1,
  },
];

// Days of week helper
export const DAYS_OF_WEEK = [
  { value: 0, label: "Sun", fullLabel: "Sunday" },
  { value: 1, label: "Mon", fullLabel: "Monday" },
  { value: 2, label: "Tue", fullLabel: "Tuesday" },
  { value: 3, label: "Wed", fullLabel: "Wednesday" },
  { value: 4, label: "Thu", fullLabel: "Thursday" },
  { value: 5, label: "Fri", fullLabel: "Friday" },
  { value: 6, label: "Sat", fullLabel: "Saturday" },
];

// Helper functions
export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getWeekDates(referenceDate: Date): Date[] {
  const dates: Date[] = [];
  const day = referenceDate.getDay();
  const diff = referenceDate.getDate() - day;
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(referenceDate);
    date.setDate(diff + i);
    dates.push(date);
  }
  
  return dates;
}
