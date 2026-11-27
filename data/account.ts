/** Mock data for the /account page (replace with your auth + booking API). */
export const demoMember = {
  name: "Dilani",
  memberSince: "2024-03-12",
  tier: "gold" as const,
  points: 2480,
  nextTierAt: 5000,
  upcoming: [
    { id: "VLR-7KQ2M", service: "Gloss & toner", stylist: "Nadeesha Perera", branch: "Colombo 07", date: "2026-12-04", time: "11:30", price: 4800 },
    { id: "VLR-9XR4T", service: "Gel manicure", stylist: "Tharushi Jayawardena", branch: "Nugegoda", date: "2026-12-18", time: "16:00", price: 4500 },
  ],
  past: [
    { id: "VLR-3HD8P", service: "Balayage", stylist: "Nadeesha Perera", branch: "Colombo 07", date: "2026-10-09", time: "10:00", price: 24000, points: 240 },
    { id: "VLR-5MW2C", service: "Signature facial", stylist: "Tharushi Jayawardena", branch: "Nugegoda", date: "2026-08-21", time: "15:00", price: 6500, points: 65 },
    { id: "VLR-8PL6V", service: "Signature cut & blow-dry", stylist: "Kasun Fernando", branch: "Colombo 07", date: "2026-07-02", time: "12:30", price: 4500, points: 45 },
  ],
};

/** Mock appointments for /admin */
export type AdminStatus = "Booked" | "Arrived" | "Done";
export type AdminAppointment = { id: string; client: string; service: string; stylist: string; start: number; slots: number; status: AdminStatus };

/** start = index of 30-minute slot from 09:00 */
export const adminAppointments: AdminAppointment[] = [
  { id: "a1", client: "Amaya R.", service: "Balayage", stylist: "nadeesha-perera", start: 1, slots: 6, status: "Arrived" },
  { id: "a2", client: "Shehan P.", service: "Men's cut", stylist: "ravindu-silva", start: 0, slots: 1, status: "Done" },
  { id: "a3", client: "Nethmi K.", service: "Gel manicure", stylist: "tharushi-jayawardena", start: 2, slots: 2, status: "Booked" },
  { id: "a4", client: "Ruvini D.", service: "Bridal trial", stylist: "ishara-wijesinghe", start: 4, slots: 5, status: "Booked" },
  { id: "a5", client: "Tharindu M.", service: "Skin fade", stylist: "ravindu-silva", start: 3, slots: 1, status: "Booked" },
  { id: "a6", client: "Hiruni S.", service: "Signature cut", stylist: "kasun-fernando", start: 2, slots: 2, status: "Booked" },
  { id: "a7", client: "Malsha W.", service: "Signature facial", stylist: "tharushi-jayawardena", start: 6, slots: 2, status: "Booked" },
  { id: "a8", client: "Kavindi A.", service: "Blow-dry", stylist: "kasun-fernando", start: 7, slots: 1, status: "Booked" },
];
