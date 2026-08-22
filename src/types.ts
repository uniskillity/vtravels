export type Role = 'customer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  createdAt?: string;
}

export interface TourItineraryDay {
  day: number;
  title: string;
  description: string;
  meals?: string;
  overnight?: string;
}

export interface Tour {
  id: string;
  slug: string;
  title: string;
  destination: string;
  destinationSlug: string;
  duration: string; // e.g., "5 Days / 4 Nights"
  durationDays: number;
  price: number; // in PKR
  currency: string;
  coverImage: string;
  galleryImages: string[];
  shortDescription: string;
  description: string;
  tourType: 'Group' | 'Private' | 'Honeymoon' | 'Family' | 'Adventure' | 'Custom';
  itinerary: TourItineraryDay[];
  included: string[];
  excluded: string[];
  accommodationInfo: string;
  transportInfo: string;
  importantInfo: string;
  cancellationPolicy: string;
  availability: 'Available' | 'Limited' | 'On Request';
  status: 'published' | 'draft';
  isFeatured?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  heroImage: string;
  gallery: string[];
  description: string;
  thingsToDo: string[];
  bestTimeToVisit: string;
  recommendedDuration: string;
  altitude?: string;
  location?: string;
  featured?: boolean;
  seoTitle?: string;
  seoDescription?: string;
}

export type RequestStatus = 'Pending' | 'Confirmed' | 'Cancelled' | 'Completed';

// --- Flight Models ---
export type FlightTripType = 'one-way' | 'return' | 'multi-city';
export type FlightCabinClass = 'Economy' | 'Premium Economy' | 'Business' | 'First' | 'Executive';

export interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  airlineCode: string;
  airlineLogo: string;
  departureCity: string;
  departureAirport: string;
  departureAirportCode: string;
  departureTime: string; // e.g. "07:30"
  departureDate?: string;
  arrivalCity: string;
  arrivalAirport: string;
  arrivalAirportCode: string;
  arrivalTime: string; // e.g. "08:45"
  arrivalDate?: string;
  duration: string; // e.g. "1h 15m"
  durationMinutes: number;
  stops: number; // 0 = Direct, 1 = 1 Stop
  stopCities?: string[];
  cabinClass: 'Economy' | 'Business' | 'Executive';
  price: number; // in PKR
  originalPrice?: number;
  seatsAvailable: number;
  baggage: string; // e.g. "20 kg check-in + 7 kg cabin"
  refundable: boolean;
  aircraft: string; // e.g. "Airbus A320"
  mealIncluded: boolean;
  featuredDeal?: boolean;
  liveStatus?: 'On Time' | 'Boarding' | 'Departed' | 'En Route' | 'Landed' | 'Delayed' | 'Scheduled' | 'Weather Standby';
  terminal?: string;
  gate?: string;
  routeType?: 'Northern Sector' | 'Domestic Trunk' | 'International Feeder' | 'Charter Mountain';
  flightRemarks?: string;
  altitudeFt?: number;
  groundSpeedKts?: number;
}

export interface FlightPassenger {
  title: 'Mr' | 'Ms' | 'Mrs';
  firstName: string;
  lastName: string;
  dob?: string;
  cnicOrPassport: string;
  nationality?: string;
  seatNumber?: string;
}

export interface FlightBooking {
  id: string;
  reference: string; // VT-FL-XXXXX
  pnr: string;
  userId?: string;
  flightId: string;
  flight: Flight;
  returnFlight?: Flight;
  tripType: 'one-way' | 'return' | 'multi-city';
  departureDate: string;
  returnDate?: string;
  passengers: FlightPassenger[];
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  totalAmount: number;
  discountAmount?: number;
  promoCode?: string;
  paymentMethod: 'Cash / Bank Transfer' | 'EasyPaisa' | 'JazzCash' | 'Credit / Debit Card' | 'Pay at Desk (Gamba Skardu)';
  paymentStatus: 'Paid' | 'Pending Verification' | 'Unpaid';
  bookingStatus: RequestStatus;
  specialRequests?: string;
  eTicketIssued: boolean;
  createdAt: string;
}

// --- Bus Models ---
export interface BusSeat {
  id: string;
  number: string;
  row: number;
  col: number;
  isBooked: boolean;
  isFemaleOnly?: boolean;
  price: number;
}

export interface Bus {
  id: string;
  operator: string;
  operatorLogo: string;
  busType: 'Super Luxury Sleeper' | 'Executive AC' | 'Business Class' | 'Daewoo Luxury' | 'Royal Express';
  departureCity: string;
  departureTerminal: string;
  departureTime: string; // e.g. "20:00"
  arrivalCity: string;
  arrivalTerminal: string;
  arrivalTime: string; // e.g. "14:00 (Next Day)"
  duration: string; // e.g. "18h 00m"
  price: number; // in PKR
  originalPrice?: number;
  totalSeats: number;
  availableSeatsCount: number;
  bookedSeats: string[]; // e.g. ["1", "4", "5", "12"]
  femaleOnlySeats?: string[];
  rating: number; // 4.7
  reviewsCount: number;
  amenities: string[]; // ["WiFi", "AC", "Charging Port", "Refreshments", "Water Bottle", "Audio / Video", "Blanket"]
  cancellationPolicy: string;
  viaRoute?: string; // e.g. "Via Hazara Motorway & Babusar / KKH"
}

export interface BusBooking {
  id: string;
  reference: string; // VT-BS-XXXXX
  ticketNumber: string;
  userId?: string;
  busId: string;
  bus: Bus;
  travelDate: string;
  selectedSeats: string[];
  passengerName: string;
  passengerCnic: string;
  passengerPhone: string;
  passengerEmail: string;
  passengerGender: 'Male' | 'Female';
  boardingTerminal: string;
  droppingTerminal: string;
  totalAmount: number;
  promoCode?: string;
  discountAmount?: number;
  paymentMethod: 'EasyPaisa' | 'JazzCash' | 'Bank Transfer' | 'Cash at Gamba Office';
  paymentStatus: 'Paid' | 'Pending Verification' | 'Unpaid';
  bookingStatus: RequestStatus;
  eTicketIssued: boolean;
  createdAt: string;
}

// --- Visa Service Models ---
export interface VisaService {
  id: string;
  country: string;
  countryCode: string;
  flag: string; // emoji or image
  visaType: string; // e.g. "Tourist E-Visa", "Business Visa", "Sticker Visa"
  processingTime: string; // e.g. "3 - 5 Working Days"
  validity: string; // e.g. "30 Days"
  stayDuration: string; // e.g. "14 Days"
  entryType: 'Single Entry' | 'Multiple Entry' | 'Single / Multiple Entry';
  pricePKR: number;
  popular?: boolean;
  requiredDocuments: string[];
  description: string;
}

export interface VisaApplication {
  id: string;
  reference: string; // VT-VS-XXXXX
  userId?: string;
  visaServiceId: string;
  country: string;
  visaType: string;
  applicantName: string;
  passportNumber: string;
  passportExpiry: string;
  dob: string;
  nationality: string;
  email: string;
  phone: string;
  travelDate: string;
  numberOfApplicants: number;
  totalAmount: number;
  status: RequestStatus;
  notes?: string;
  createdAt: string;
}

export interface Booking {
  id: string;
  reference: string; // VT-2026-XXXXX
  userId?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  pickupLocation: string;
  tourId: string;
  tourTitle: string;
  destination: string;
  travelDate: string;
  adults: number;
  children: number;
  totalTravelers: number;
  basePricePerPerson: number;
  totalAmount: number;
  specialRequirements?: string;
  status: RequestStatus;
  internalNotes?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface AirlineRequest {
  id: string;
  reference: string;
  userId?: string;
  passengerName: string;
  phone: string;
  email: string;
  departureCity: string;
  arrivalCity: string;
  departureDate: string;
  returnDate?: string;
  passengers: number;
  travelClass: 'Economy' | 'Business' | 'Executive';
  specialRequirements?: string;
  status: RequestStatus;
  createdAt: string;
}

export interface HotelRequest {
  id: string;
  reference: string;
  userId?: string;
  customerName: string;
  phone: string;
  email: string;
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
  hotelPreference: '3-Star Standard' | '4-Star Deluxe' | '5-Star Luxury' | 'Heritage Resort' | 'Budget Guest House';
  budgetPKR?: number;
  notes?: string;
  status: RequestStatus;
  createdAt: string;
}

export interface TransportRequest {
  id: string;
  reference: string;
  userId?: string;
  customerName: string;
  phone: string;
  email: string;
  vehicleType: 'Toyota Prado 4x4' | 'Toyota Hiace Grand Cabin' | 'Coaster Saloon' | 'Private Sedan' | 'Airport Transfer';
  pickup: string;
  dropoff: string;
  date: string;
  time?: string;
  passengers: number;
  driverRequired: boolean;
  notes?: string;
  status: RequestStatus;
  createdAt: string;
}

export interface CustomTripRequest {
  id: string;
  reference: string;
  userId?: string;
  customerName: string;
  phone: string;
  email: string;
  departureCity: string;
  destinations: string[];
  travelDate: string;
  durationDays: number;
  travelers: number;
  budgetPerPersonPKR: number;
  accommodationPreference: string;
  transportPreference: string;
  tourType: string;
  specialRequirements?: string;
  status: RequestStatus;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'unread' | 'replied' | 'archived';
  createdAt: string;
}

export interface Review {
  id: string;
  tourId?: string;
  tourName?: string;
  customerName: string;
  location?: string;
  rating: number; // 1-5
  reviewText: string;
  date: string;
  approved: boolean;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Booking' | 'Destinations' | 'Transport' | 'Hotels';
}

export interface CompanySettings {
  businessName: string;
  tagline: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  website: string;
  currency: string;
  currencySymbol: string;
  heroHeadline: string;
  heroSubheadline: string;
  aboutWhoWeAre: string;
  aboutMission: string;
  whyTravelWithUs: string[];
  seoDefaultTitle: string;
  seoDefaultDescription: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    whatsapp?: string;
    youtube?: string;
  };
}
