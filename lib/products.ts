export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  images: string[];
  category: string;
  specs: Record<string, string>;
  reviews: Review[];
}

export const products: Product[] = [
  {
    id: "solar-panel-400w",
    name: "400W Monocrystalline Solar Panel",
    price: 349.99,
    description:
      "High-efficiency monocrystalline solar panel with 22.8% cell efficiency. Ideal for residential and commercial rooftop installations. Built to withstand heavy snow and strong winds, this panel ensures maximum power output even in low-light conditions.",
    image: "/products/solar-panel.png",
    images: ["/products/solar-panel.png", "/products/solar-panel-alt.png"],
    category: "Solar Panels",
    specs: {
      "Maximum Power (Pmax)": "400W",
      "Cell Efficiency": "22.8%",
      "Operating Temperature": "-40°C to +85°C",
      Dimensions: "1722 x 1134 x 30 mm",
      Weight: "21.5 kg",
      Warranty: "25-year performance warranty",
    },
    reviews: [
      {
        id: "r1",
        author: "Sarah Jenkins",
        rating: 5,
        date: "2026-01-15",
        text: "Incredible efficiency. Installed 12 of these on my roof and my power bill is virtually zero now.",
      },
      {
        id: "r2",
        author: "Mark T.",
        rating: 4,
        date: "2025-11-03",
        text: "Solid build quality, very uniform color which looks great on the roof. One star off because the delivery took an extra day.",
      },
    ],
  },
  {
    id: "hybrid-inverter-5kw",
    name: "5kW Hybrid Solar Inverter",
    price: 1299.99,
    description:
      "All-in-one hybrid inverter with built-in MPPT charger. Supports grid-tied, off-grid, and battery backup modes. Seamlessly switches to battery power during grid outages, keeping your essential appliances running without interruption.",
    image: "/products/hybrid-inverter.png",
    images: ["/products/hybrid-inverter.png", "/products/hybrid-inverter-alt.png"],
    category: "Inverters",
    specs: {
      "Rated Output Power": "5000W",
      "Max PV Array Power": "6500W",
      "Battery Voltage range": "40VDC~60VDC",
      "Max Efficiency": "97.6%",
      Protection: "IP65 (Outdoor/Indoor)",
      Communication: "Wi-Fi, RS485, CAN",
    },
    reviews: [
      {
        id: "r3",
        author: "David L.",
        rating: 5,
        date: "2026-02-28",
        text: "The mobile app integration is fantastic. I can monitor my entire system's flow in real-time.",
      },
    ],
  },
  {
    id: "lifepo4-battery-10kwh",
    name: "10kWh LiFePO4 Battery Pack",
    price: 4599.99,
    description:
      "Long-life lithium iron phosphate battery with 6000+ cycle lifespan. Expandable modular design for whole-home energy storage. Safe, cobalt-free chemistry with an intelligent built-in Battery Management System (BMS).",
    image: "/products/lithium-battery.png",
    images: ["/products/lithium-battery.png", "/products/lithium-battery-alt.png"],
    category: "Batteries",
    specs: {
      Capacity: "10.24 kWh",
      "Nominal Voltage": "51.2V",
      "Cycle Life": ">6000 cycles @ 80% DOD",
      "Scalability": "Up to 15 units in parallel",
      "BMS Protections": "Overcharge, Overdischarge, Short circuit, Thermal",
      Weight: "95 kg",
    },
    reviews: [
      {
        id: "r4",
        author: "Elena Rodriguez",
        rating: 5,
        date: "2025-12-10",
        text: "Kept our lights and fridge running during a 14-hour outage last month. Absolute lifesaver.",
      },
      {
        id: "r5",
        author: "Tom H.",
        rating: 5,
        date: "2026-03-01",
        text: "Heavy, but extremely well built. The plug-and-play connectors made installation a breeze.",
      },
    ],
  },
  {
    id: "mppt-charge-controller-60a",
    name: "60A MPPT Charge Controller",
    price: 289.99,
    description:
      "Advanced MPPT solar charge controller with 99.5% tracking efficiency. LCD display with real-time monitoring and data logging. Automatically adapts to 12V, 24V, 36V, or 48V battery systems.",
    image: "/products/charge-controller.png",
    images: ["/products/charge-controller.png", "/products/charge-controller-alt.png"],
    category: "Charge Controllers",
    specs: {
      "Rated Charge Current": "60A",
      "Max PV Open Circuit Voltage": "150V",
      "Tracking Efficiency": "≥99.5%",
      "System Voltage": "12V/24V/36V/48V Auto-recognition",
      Cooling: "Die-cast aluminum heatsink",
    },
    reviews: [
      {
        id: "r6",
        author: "Cabin Dweller 99",
        rating: 4,
        date: "2025-08-22",
        text: "Pulls every last watt from my panels, even on cloudy days. Menu navigation takes a bit to get used to.",
      },
    ],
  },
  {
    id: "wind-turbine-1kw",
    name: "1kW Residential Wind Turbine",
    price: 1899.99,
    description:
      "Quiet, compact wind turbine with aerodynamic 3-blade design. Generates power in winds as low as 2.5 m/s. Perfect complement to solar systems for consistent night-time and winter energy generation.",
    image: "/products/wind-turbine.png",
    images: ["/products/wind-turbine.png", "/products/wind-turbine-alt.png"],
    category: "Wind Energy",
    specs: {
      "Rated Power": "1000W",
      "Start-up Wind Speed": "2.5 m/s",
      "Rated Wind Speed": "11 m/s",
      "Rotor Diameter": "1.8m",
      "Blade Material": "Nylon carbon fiber",
      Generator: "3-phase permanent magnet synchronous",
    },
    reviews: [
      {
        id: "r7",
        author: "Coastal Living",
        rating: 5,
        date: "2026-01-05",
        text: "Surprisingly quiet! I was worried about noise but you can barely hear it over the wind itself.",
      },
    ],
  },
  {
    id: "solar-flood-light-200w",
    name: "200W Solar LED Flood Light",
    price: 129.99,
    description:
      "Ultra-bright solar-powered flood light with built-in panel and dusk-to-dawn sensor. IP67 waterproof for outdoor security. Includes a remote control for timer and brightness settings.",
    image: "/products/solar-flood-light.png",
    images: ["/products/solar-flood-light.png", "/products/solar-flood-light-alt.png"],
    category: "Solar Lighting",
    specs: {
      "LED Power": "200W Equivalent",
      "Luminous Flux": "16,000 lm",
      "Battery Capacity": "24,000 mAh",
      "Charging Time": "4-6 hours (direct sunlight)",
      "Lighting Time": "Up to 14 hours",
      Waterproof: "IP67 Rating",
    },
    reviews: [
      {
        id: "r8",
        author: "Mike B.",
        rating: 5,
        date: "2025-10-18",
        text: "Lights up the entire driveway and barn area. The motion sensor option works flawlessly.",
      },
      {
        id: "r9",
        author: "J. Anderson",
        rating: 4,
        date: "2026-02-12",
        text: "Great light, but the mounting bracket could be a little thicker. Still, amazing value for the price.",
      },
    ],
  },
];
