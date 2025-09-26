// Mock data for CarKeep application
export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  vin: string;
  image?: string;
  mileage: number;
  purchaseDate: string;
  color: string;
  licensePlate: string;
  status: "up-to-date" | "due-soon" | "overdue";
  lastService?: string;
  nextService?: string;
  upcomingCount: number;
}

export interface Service {
  id: string;
  vehicleId: string;
  type: string;
  description: string;
  cost: number;
  date: string;
  mileage: number;
  provider: string;
  notes?: string;
  parts?: string[];
  images?: string[];
}

export interface Reminder {
  id: string;
  vehicleId: string;
  type: string;
  description: string;
  dueDate: string;
  dueMileage?: number;
  status: "pending" | "completed" | "overdue";
  priority: "low" | "medium" | "high";
  createdDate: string;
}

// Mock vehicles data - Enhanced with more realistic variety
export const mockVehicles: Vehicle[] = [
  {
    id: "1",
    make: "Honda",
    model: "Civic",
    year: 2020,
    vin: "1HGBH41JXMN109186",
    mileage: 45230,
    purchaseDate: "2020-03-15",
    color: "Silver",
    licensePlate: "ABC-1234",
    status: "due-soon",
    lastService: "2024-08-15",
    nextService: "2024-11-15",
    upcomingCount: 2,
    image: "/images/placeholders/honda-civic.jpg",
  },
  {
    id: "2",
    make: "Toyota",
    model: "Camry",
    year: 2018,
    vin: "4T1BF1FK5JU123456",
    mileage: 72100,
    purchaseDate: "2018-06-20",
    color: "Pearl White",
    licensePlate: "XYZ-5678",
    status: "overdue",
    lastService: "2024-05-10",
    nextService: "2024-08-10",
    upcomingCount: 4,
    image: "/images/placeholders/toyota-camry.jpg",
  },
  {
    id: "3",
    make: "BMW",
    model: "X3",
    year: 2022,
    vin: "5UXTY3C00N9L12345",
    mileage: 18500,
    purchaseDate: "2022-01-10",
    color: "Jet Black",
    licensePlate: "BMW-2022",
    status: "up-to-date",
    lastService: "2024-09-01",
    nextService: "2025-03-01",
    upcomingCount: 1,
    image: "/images/placeholders/bmw-x3.jpg",
  },
  {
    id: "4",
    make: "Ford",
    model: "F-150",
    year: 2021,
    vin: "1FTEW1EP7MKE12345",
    mileage: 34750,
    purchaseDate: "2021-05-22",
    color: "Oxford White",
    licensePlate: "FORD-150",
    status: "due-soon",
    lastService: "2024-07-20",
    nextService: "2024-10-20",
    upcomingCount: 3,
    image: "/images/placeholders/ford-f150.jpg",
  },
  {
    id: "5",
    make: "Tesla",
    model: "Model 3",
    year: 2023,
    vin: "5YJ3E1EA9PF123456",
    mileage: 12800,
    purchaseDate: "2023-02-14",
    color: "Pearl White Multi-Coat",
    licensePlate: "TESLA-3",
    status: "up-to-date",
    lastService: "2024-08-30",
    nextService: "2025-02-28",
    upcomingCount: 0,
    image: "/images/placeholders/tesla-model3.jpg",
  },
];

// Mock services data - Enhanced with realistic variety and pricing
export const mockServices: Service[] = [
  // Honda Civic services
  {
    id: "s1",
    vehicleId: "1",
    type: "Oil Change",
    description: "Regular oil change with full synthetic oil",
    cost: 75.99,
    date: "2024-08-15",
    mileage: 44800,
    provider: "Quick Lube Plus",
    parts: ["Full Synthetic Oil (5 quarts)", "Premium Oil Filter"],
    notes:
      "Used Mobil 1 5W-30 full synthetic oil. Next change at 48,000 miles.",
  },
  {
    id: "s2",
    vehicleId: "1",
    type: "Tire Rotation",
    description: "Rotated all four tires and checked pressure",
    cost: 45.0,
    date: "2024-08-15",
    mileage: 44800,
    provider: "Quick Lube Plus",
    notes:
      "All tires showing even wear. Adjusted pressure to 32 PSI all around.",
  },
  {
    id: "s3",
    vehicleId: "1",
    type: "Air Filter Replacement",
    description: "Replaced engine air filter",
    cost: 29.99,
    date: "2024-05-10",
    mileage: 42500,
    provider: "AutoZone",
    parts: ["Engine Air Filter"],
    notes: "Old filter was moderately dirty. Improved engine breathing.",
  },
  {
    id: "s4",
    vehicleId: "1",
    type: "Brake Inspection",
    description: "Complete brake system inspection",
    cost: 0.0,
    date: "2024-02-20",
    mileage: 40200,
    provider: "Honda Dealership",
    notes: "Front pads at 60%, rear pads at 70%. Good condition overall.",
  },

  // Toyota Camry services
  {
    id: "s5",
    vehicleId: "2",
    type: "Brake Service",
    description: "Replaced front brake pads and rotors",
    cost: 420.5,
    date: "2024-05-10",
    mileage: 71200,
    provider: "Mike's Auto Repair",
    parts: ["Front brake pads", "Front rotors", "Brake fluid"],
    notes: "Rear brakes still have 40% life remaining. Rotors were warped.",
  },
  {
    id: "s6",
    vehicleId: "2",
    type: "Oil Change",
    description: "Regular maintenance oil change",
    cost: 68.75,
    date: "2024-03-20",
    mileage: 69800,
    provider: "Jiffy Lube",
    parts: ["Conventional Oil (5 quarts)", "Oil Filter"],
    notes: "Switched to conventional oil per customer preference.",
  },
  {
    id: "s7",
    vehicleId: "2",
    type: "Transmission Service",
    description: "Transmission fluid change and filter replacement",
    cost: 285.99,
    date: "2024-01-15",
    mileage: 68500,
    provider: "Toyota Dealership",
    parts: ["Transmission Fluid", "Transmission Filter", "Pan Gasket"],
    notes: "Fluid was dark but not burnt. Good maintenance interval.",
  },
  {
    id: "s8",
    vehicleId: "2",
    type: "Battery Replacement",
    description: "Replaced 12V battery and cleaned terminals",
    cost: 149.99,
    date: "2023-11-28",
    mileage: 67200,
    provider: "Costco Auto Center",
    parts: ["Interstate Battery Group 35"],
    notes: "Old battery failing load test. 36-month warranty on new battery.",
  },

  // BMW X3 services
  {
    id: "s9",
    vehicleId: "3",
    type: "Annual Inspection",
    description: "BMW comprehensive annual inspection",
    cost: 189.99,
    date: "2024-09-01",
    mileage: 18200,
    provider: "BMW Service Center",
    notes: "Passed all BMW standards. Minor software updates performed.",
  },
  {
    id: "s10",
    vehicleId: "3",
    type: "Oil Change",
    description: "BMW Longlife oil change service",
    cost: 129.99,
    date: "2024-06-15",
    mileage: 16800,
    provider: "BMW Service Center",
    parts: ["BMW Longlife-04 Oil", "BMW Oil Filter"],
    notes: "Used genuine BMW parts. Next service at 25,000 miles or 1 year.",
  },

  // Ford F-150 services
  {
    id: "s11",
    vehicleId: "4",
    type: "Oil Change",
    description: "Heavy-duty oil change with diesel oil",
    cost: 89.99,
    date: "2024-07-20",
    mileage: 34200,
    provider: "Ford Quick Lane",
    parts: ["Diesel Engine Oil (7 quarts)", "Heavy Duty Oil Filter"],
    notes: "Used Motorcraft diesel oil. Checked all fluid levels.",
  },
  {
    id: "s12",
    vehicleId: "4",
    type: "Tire Rotation",
    description: "Rotated all tires and checked tread depth",
    cost: 55.0,
    date: "2024-07-20",
    mileage: 34200,
    provider: "Ford Quick Lane",
    notes:
      "All tires showing good tread. Adjusted to 35 PSI for truck loading.",
  },
  {
    id: "s13",
    vehicleId: "4",
    type: "Cabin Air Filter",
    description: "Replaced cabin air filter",
    cost: 39.99,
    date: "2024-04-10",
    mileage: 32800,
    provider: "AutoZone",
    parts: ["Cabin Air Filter"],
    notes: "Old filter was clogged with debris. Improved HVAC airflow.",
  },

  // Tesla Model 3 services
  {
    id: "s14",
    vehicleId: "5",
    type: "Annual Service",
    description: "Tesla annual maintenance check",
    cost: 175.0,
    date: "2024-08-30",
    mileage: 12500,
    provider: "Tesla Service Center",
    notes: "Software updated to 2024.26. All systems performing optimally.",
  },
  {
    id: "s15",
    vehicleId: "5",
    type: "Cabin Air Filter",
    description: "Replaced HEPA cabin air filter",
    cost: 89.99,
    date: "2024-08-30",
    mileage: 12500,
    provider: "Tesla Service Center",
    parts: ["Tesla HEPA Filter"],
    notes: "Upgraded to HEPA filtration for better air quality.",
  },
  {
    id: "s16",
    vehicleId: "5",
    type: "Tire Rotation",
    description: "Rotated tires and aligned wheels",
    cost: 125.0,
    date: "2024-05-15",
    mileage: 10200,
    provider: "Tesla Service Center",
    notes: "Minor alignment adjustment needed. Tires wearing evenly now.",
  },
];

// Mock reminders data - Enhanced with comprehensive reminders
export const mockReminders: Reminder[] = [
  // Honda Civic reminders
  {
    id: "r1",
    vehicleId: "1",
    type: "Oil Change",
    description: "Next oil change due - Full synthetic",
    dueDate: "2024-11-15",
    dueMileage: 48000,
    status: "pending",
    priority: "medium",
    createdDate: "2024-08-15",
  },
  {
    id: "r2",
    vehicleId: "1",
    type: "State Inspection",
    description: "Annual state inspection and emissions test",
    dueDate: "2024-12-01",
    status: "pending",
    priority: "high",
    createdDate: "2024-09-01",
  },
  {
    id: "r3",
    vehicleId: "1",
    type: "Tire Rotation",
    description: "Rotate tires for even wear",
    dueDate: "2024-12-15",
    dueMileage: 50000,
    status: "pending",
    priority: "low",
    createdDate: "2024-08-15",
  },

  // Toyota Camry reminders (some overdue)
  {
    id: "r4",
    vehicleId: "2",
    type: "Oil Change",
    description: "OVERDUE: Oil change needed immediately",
    dueDate: "2024-08-10",
    dueMileage: 74000,
    status: "overdue",
    priority: "high",
    createdDate: "2024-05-10",
  },
  {
    id: "r5",
    vehicleId: "2",
    type: "Tire Rotation",
    description: "Rotate tires for even wear",
    dueDate: "2024-10-15",
    dueMileage: 75000,
    status: "pending",
    priority: "low",
    createdDate: "2024-05-10",
  },
  {
    id: "r6",
    vehicleId: "2",
    type: "Coolant Flush",
    description: "OVERDUE: Coolant system flush and refill",
    dueDate: "2024-09-01",
    dueMileage: 75000,
    status: "overdue",
    priority: "high",
    createdDate: "2024-01-15",
  },
  {
    id: "r7",
    vehicleId: "2",
    type: "Brake Inspection",
    description: "Check rear brakes and brake fluid",
    dueDate: "2024-11-10",
    dueMileage: 76000,
    status: "pending",
    priority: "medium",
    createdDate: "2024-05-10",
  },
  {
    id: "r8",
    vehicleId: "2",
    type: "Registration Renewal",
    description: "Vehicle registration expires",
    dueDate: "2024-12-20",
    status: "pending",
    priority: "high",
    createdDate: "2024-09-20",
  },

  // BMW X3 reminders
  {
    id: "r9",
    vehicleId: "3",
    type: "Oil Change",
    description: "BMW Longlife oil change service",
    dueDate: "2025-03-01",
    dueMileage: 25000,
    status: "pending",
    priority: "medium",
    createdDate: "2024-09-01",
  },
  {
    id: "r10",
    vehicleId: "3",
    type: "Brake Fluid",
    description: "BMW brake fluid replacement (2-year interval)",
    dueDate: "2025-06-01",
    status: "pending",
    priority: "medium",
    createdDate: "2024-09-01",
  },

  // Ford F-150 reminders
  {
    id: "r11",
    vehicleId: "4",
    type: "Oil Change",
    description: "Heavy-duty oil change due",
    dueDate: "2024-10-20",
    dueMileage: 37000,
    status: "pending",
    priority: "medium",
    createdDate: "2024-07-20",
  },
  {
    id: "r12",
    vehicleId: "4",
    type: "Differential Service",
    description: "Front and rear differential fluid change",
    dueDate: "2024-11-15",
    dueMileage: 40000,
    status: "pending",
    priority: "medium",
    createdDate: "2024-07-20",
  },
  {
    id: "r13",
    vehicleId: "4",
    type: "Air Filter",
    description: "Replace engine air filter",
    dueDate: "2024-12-10",
    dueMileage: 38000,
    status: "pending",
    priority: "low",
    createdDate: "2024-07-20",
  },

  // Tesla Model 3 reminders
  {
    id: "r14",
    vehicleId: "5",
    type: "Tire Rotation",
    description: "Rotate tires and check alignment",
    dueDate: "2025-01-15",
    dueMileage: 18000,
    status: "pending",
    priority: "low",
    createdDate: "2024-08-30",
  },
  {
    id: "r15",
    vehicleId: "5",
    type: "Annual Service",
    description: "Tesla annual comprehensive check",
    dueDate: "2025-08-30",
    dueMileage: 22000,
    status: "pending",
    priority: "medium",
    createdDate: "2024-08-30",
  },

  // Completed reminders (for history)
  {
    id: "r16",
    vehicleId: "3",
    type: "Annual Inspection",
    description: "BMW annual inspection completed",
    dueDate: "2024-09-01",
    status: "completed",
    priority: "high",
    createdDate: "2024-06-01",
  },
  {
    id: "r17",
    vehicleId: "5",
    type: "Cabin Air Filter",
    description: "Replace HEPA cabin air filter - completed",
    dueDate: "2024-08-30",
    status: "completed",
    priority: "low",
    createdDate: "2024-05-30",
  },
];

// Helper functions
export const getVehicleById = (id: string) =>
  mockVehicles.find((v) => v.id === id);

export const getServicesByVehicle = (vehicleId: string) =>
  mockServices.filter((s) => s.vehicleId === vehicleId);

export const getRemindersByVehicle = (vehicleId: string) =>
  mockReminders.filter((r) => r.vehicleId === vehicleId);

export const getUpcomingReminders = (limit = 5) =>
  mockReminders
    .filter((r) => r.status === "pending")
    .sort(
      (a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
    )
    .slice(0, limit);

export const getOverdueReminders = () =>
  mockReminders.filter((r) => r.status === "overdue");

export const getRecentServices = (limit = 5) =>
  mockServices
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);

export const getTotalExpenses = (months = 12) => {
  const cutoffDate = new Date();
  cutoffDate.setMonth(cutoffDate.getMonth() - months);

  return mockServices
    .filter((s) => new Date(s.date) >= cutoffDate)
    .reduce((total, service) => total + service.cost, 0);
};

export const getMonthlyExpenses = () => {
  const monthlyData: { [key: string]: number } = {};

  mockServices.forEach((service) => {
    const date = new Date(service.date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    monthlyData[monthKey] = (monthlyData[monthKey] || 0) + service.cost;
  });

  return Object.entries(monthlyData)
    .map(([month, amount]) => ({ month, amount }))
    .sort((a, b) => a.month.localeCompare(b.month));
};

export const getReminderPriority = (reminder: Reminder): string => {
  if (reminder.status === "overdue") {
    return "high";
  }

  const dueDate = new Date(reminder.dueDate);
  const today = new Date();
  const daysUntilDue = Math.ceil(
    (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (daysUntilDue <= 7) {
    return "high";
  } else if (daysUntilDue <= 30) {
    return "medium";
  }

  return reminder.priority;
};
