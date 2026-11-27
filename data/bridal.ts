export const bridalPackages = [
  {
    id: "trial",
    name: "Bridal trial",
    price: 12000,
    duration: "2.5 hours",
    includes: ["Full hair and makeup run-through", "Jewellery and dupatta placement", "Timing plan for the day", "Fee deducted from your package"],
  },
  {
    id: "kandyan",
    name: "Kandyan bride",
    price: 65000,
    duration: "4 – 5 hours",
    includes: ["Kandyan dressing and osariya draping", "Hair with jasmine and nalal patiya", "Airbrush makeup", "Touch-up kit and on-call artist", "One bridal trial included"],
    featured: true,
  },
  {
    id: "western",
    name: "Western bride",
    price: 55000,
    duration: "3 – 4 hours",
    includes: ["Bridal hair and veil setting", "Long-wear makeup", "Lashes and touch-up kit", "One bridal trial included"],
  },
  {
    id: "party",
    name: "Bridal party",
    price: 8500,
    duration: "Per person",
    includes: ["Hair or makeup per guest", "Saree draping add-on Rs. 3,500", "Group of four or more: 10% off"],
  },
] as const;

export const dressingStyles = ["Kandyan", "Indian", "Western", "Low-country", "Other"] as const;
