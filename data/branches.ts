export type Branch = {
  id: "colombo-07" | "nugegoda" | "kandy";
  name: string;
  address: string;
  street: string;
  locality: string;
  region: string;
  postalCode: string;
  phone: string;
  geo: { lat: number; lng: number };
  hours: { days: string; open: string; close: string }[];
  /** schema.org openingHoursSpecification */
  openingHours: { dayOfWeek: string[]; opens: string; closes: string }[];
  mapUrl: string;
  parking: string;
};

const allDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export const branches: Branch[] = [
  {
    id: "colombo-07",
    name: "Colombo 07",
    address: "Ward Place, Colombo 07",
    street: "Ward Place",
    locality: "Colombo",
    region: "Western Province",
    postalCode: "00700",
    phone: "+94 11 234 5678",
    geo: { lat: 6.9147, lng: 79.8656 },
    hours: [{ days: "Mon – Sun", open: "09:00", close: "20:00" }],
    openingHours: [{ dayOfWeek: allDays, opens: "09:00", closes: "20:00" }],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Ward+Place+Colombo+07",
    parking: "Free parking for four cars at the front",
  },
  {
    id: "nugegoda",
    name: "Nugegoda",
    address: "High Level Road, Nugegoda",
    street: "High Level Road",
    locality: "Nugegoda",
    region: "Western Province",
    postalCode: "10250",
    phone: "+94 11 281 2345",
    geo: { lat: 6.8649, lng: 79.8997 },
    hours: [{ days: "Mon – Sun", open: "09:00", close: "19:30" }],
    openingHours: [{ dayOfWeek: allDays, opens: "09:00", closes: "19:30" }],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=High+Level+Road+Nugegoda",
    parking: "Street parking and a paid car park two minutes away",
  },
  {
    id: "kandy",
    name: "Kandy",
    address: "Peradeniya Road, Kandy",
    street: "Peradeniya Road",
    locality: "Kandy",
    region: "Central Province",
    postalCode: "20000",
    phone: "+94 81 220 3456",
    geo: { lat: 7.2836, lng: 80.6237 },
    hours: [
      { days: "Tue – Sun", open: "09:30", close: "19:00" },
      { days: "Monday", open: "Closed", close: "" },
    ],
    openingHours: [
      { dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "09:30", closes: "19:00" },
    ],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Peradeniya+Road+Kandy",
    parking: "Private parking behind the salon",
  },
];

export const branchById = (id: string) => branches.find((b) => b.id === id);
