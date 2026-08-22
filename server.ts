import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import {
  INITIAL_SETTINGS,
  INITIAL_DESTINATIONS,
  INITIAL_TOURS,
  INITIAL_FAQS,
  INITIAL_REVIEWS,
  INITIAL_FLIGHTS,
  INITIAL_BUSES,
  INITIAL_VISAS
} from './src/data/initialData.js';
import {
  Booking,
  AirlineRequest,
  HotelRequest,
  TransportRequest,
  CustomTripRequest,
  ContactMessage,
  Tour,
  Destination,
  CompanySettings,
  User,
  Review,
  FAQ,
  Flight,
  FlightBooking,
  Bus,
  BusBooking,
  VisaService,
  VisaApplication
} from './src/types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const DB_FILE = path.join(__dirname, 'data', 'db.json');

// Interface for DB file structure
interface DatabaseSchema {
  settings: CompanySettings;
  destinations: Destination[];
  tours: Tour[];
  bookings: Booking[];
  flights: Flight[];
  flightBookings: FlightBooking[];
  buses: Bus[];
  busBookings: BusBooking[];
  visaServices: VisaService[];
  visaApplications: VisaApplication[];
  airlineRequests: AirlineRequest[];
  hotelRequests: HotelRequest[];
  transportRequests: TransportRequest[];
  customTripRequests: CustomTripRequest[];
  contactMessages: ContactMessage[];
  reviews: Review[];
  faqs: FAQ[];
  users: User[];
}

// In-Memory Database initialized with default data
let db: DatabaseSchema = {
  settings: INITIAL_SETTINGS,
  destinations: INITIAL_DESTINATIONS,
  tours: INITIAL_TOURS,
  flights: INITIAL_FLIGHTS,
  flightBookings: [
    {
      id: 'fbk-1',
      reference: 'VT-FL-2026-88192',
      pnr: 'PK782KDU',
      userId: 'usr-demo',
      flightId: 'fl-1',
      flight: INITIAL_FLIGHTS[0],
      tripType: 'one-way',
      departureDate: '2026-09-15',
      passengers: [
        {
          title: 'Mr',
          firstName: 'Ali',
          lastName: 'Ahmed',
          cnicOrPassport: '37405-1234567-1',
          seatNumber: '4A'
        }
      ],
      contactName: 'Ali Ahmed',
      contactEmail: 'traveler@vtravels.com',
      contactPhone: '+92 300 9988776',
      totalAmount: 18500,
      paymentMethod: 'Credit / Debit Card',
      paymentStatus: 'Paid',
      bookingStatus: 'Confirmed',
      eTicketIssued: true,
      createdAt: new Date().toISOString()
    }
  ],
  buses: INITIAL_BUSES,
  busBookings: [
    {
      id: 'bbk-1',
      reference: 'VT-BS-2026-34912',
      ticketNumber: 'MT-SKD-9921',
      userId: 'usr-demo',
      busId: 'bus-1',
      bus: INITIAL_BUSES[0],
      travelDate: '2026-09-18',
      selectedSeats: ['5', '6'],
      passengerName: 'Kamran Haider',
      passengerCnic: '71501-9988221-3',
      passengerPhone: '+92 345 5544332',
      passengerEmail: 'traveler@vtravels.com',
      passengerGender: 'Male',
      boardingTerminal: 'Pirwadhai / Faizabad Intercity Terminal, Rawalpindi',
      droppingTerminal: 'V Travels Gamba Desk & Yadgar Chowk, Skardu',
      totalAmount: 10400,
      paymentMethod: 'EasyPaisa',
      paymentStatus: 'Paid',
      bookingStatus: 'Confirmed',
      eTicketIssued: true,
      createdAt: new Date().toISOString()
    }
  ],
  visaServices: INITIAL_VISAS,
  visaApplications: [
    {
      id: 'va-1',
      reference: 'VT-VS-2026-1029',
      userId: 'usr-demo',
      visaServiceId: 'visa-uae',
      country: 'United Arab Emirates (Dubai)',
      visaType: '30 Days Tourist E-Visa',
      applicantName: 'Traveler Ali',
      passportNumber: 'BL1928374',
      passportExpiry: '2030-05-12',
      dob: '1992-04-18',
      nationality: 'Pakistani',
      email: 'traveler@vtravels.com',
      phone: '+92 300 9988776',
      travelDate: '2026-10-01',
      numberOfApplicants: 1,
      totalAmount: 28500,
      status: 'Confirmed',
      notes: 'Embassy file generated, evisa under final clearance.',
      createdAt: new Date().toISOString()
    }
  ],
  bookings: [
    {
      id: 'bk-1',
      reference: 'VT-2026-00001',
      customerName: 'Muhammad Salman',
      customerEmail: 'salman.skardu@gmail.com',
      customerPhone: '+92 300 1234567',
      pickupLocation: 'Skardu Airport',
      tourId: 'tour-skardu-explorer',
      tourTitle: 'Skardu Explorer Tour',
      destination: 'Skardu Valley',
      travelDate: '2026-09-10',
      adults: 2,
      children: 1,
      totalTravelers: 3,
      basePricePerPerson: 65000,
      totalAmount: 195000,
      specialRequirements: 'Airport pickup required; vegetarian meals.',
      status: 'Confirmed',
      internalNotes: 'Confirmed 4x4 Prado driver Hasan.',
      createdAt: new Date().toISOString()
    }
  ],
  airlineRequests: [
    {
      id: 'air-1',
      reference: 'VT-2026-AR001',
      passengerName: 'Tariq Mahmood',
      phone: '+92 321 8889900',
      email: 'tariq@gmail.com',
      departureCity: 'Islamabad (ISB)',
      arrivalCity: 'Skardu (KDU)',
      departureDate: '2026-09-05',
      returnDate: '2026-09-12',
      passengers: 2,
      travelClass: 'Economy',
      specialRequirements: 'Window seats preferred.',
      status: 'Pending',
      createdAt: new Date().toISOString()
    }
  ],
  hotelRequests: [],
  transportRequests: [],
  customTripRequests: [],
  contactMessages: [],
  reviews: INITIAL_REVIEWS,
  faqs: INITIAL_FAQS,
  users: [
    {
      id: 'usr-admin',
      name: 'V Travels Admin',
      email: 'vtravels794@gmail.com',
      phone: '+92 348 4511415',
      role: 'admin',
      createdAt: new Date().toISOString()
    },
    {
      id: 'usr-demo',
      name: 'Traveler Ali',
      email: 'traveler@vtravels.com',
      phone: '+92 300 9988776',
      role: 'customer',
      createdAt: new Date().toISOString()
    }
  ]
};

// Load DB from disk if exists
function loadDb() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      db = { ...db, ...parsed };

      // Ensure db.flights is updated with latest live status data & all airlines
      if (!parsed.flights || parsed.flights.length < INITIAL_FLIGHTS.length || !parsed.flights[0]?.liveStatus) {
        db.flights = INITIAL_FLIGHTS;
        saveDb();
      }
      console.log('[DB] Loaded database from disk.');
    } else {
      saveDb();
    }
  } catch (err) {
    console.warn('[DB] Failed to load db file, using default data:', err);
  }
}

function saveDb() {
  try {
    const dir = path.dirname(DB_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('[DB] Error saving db:', err);
  }
}

loadDb();

// Helper to generate reference numbers
function generateReference(prefix: string): string {
  const year = new Date().getFullYear();
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  return `VT-${year}-${prefix}${randomNum}`;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // --- API ROUTES ---

  // Health
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', app: 'V Travels', time: new Date().toISOString() });
  });

  // Settings
  app.get('/api/settings', (req: Request, res: Response) => {
    res.json(db.settings);
  });

  app.put('/api/settings', (req: Request, res: Response) => {
    db.settings = { ...db.settings, ...req.body };
    saveDb();
    res.json(db.settings);
  });

  // Destinations
  app.get('/api/destinations', (req: Request, res: Response) => {
    res.json(db.destinations);
  });

  app.get('/api/destinations/:slug', (req: Request, res: Response) => {
    const dest = db.destinations.find(
      (d) => d.slug === req.params.slug || d.id === req.params.slug
    );
    if (!dest) {
      return res.status(404).json({ error: 'Destination not found' });
    }
    res.json(dest);
  });

  app.post('/api/destinations', (req: Request, res: Response) => {
    const newDest: Destination = {
      id: `dest-${Date.now()}`,
      slug: req.body.slug || req.body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: req.body.name,
      tagline: req.body.tagline || '',
      heroImage: req.body.heroImage || 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
      gallery: req.body.gallery || [],
      description: req.body.description || '',
      thingsToDo: req.body.thingsToDo || [],
      bestTimeToVisit: req.body.bestTimeToVisit || 'April to October',
      recommendedDuration: req.body.recommendedDuration || '3-5 Days',
      altitude: req.body.altitude,
      location: req.body.location,
      featured: req.body.featured ?? false,
      seoTitle: req.body.seoTitle,
      seoDescription: req.body.seoDescription
    };
    db.destinations.push(newDest);
    saveDb();
    res.status(201).json(newDest);
  });

  app.put('/api/destinations/:id', (req: Request, res: Response) => {
    const index = db.destinations.findIndex((d) => d.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Destination not found' });
    db.destinations[index] = { ...db.destinations[index], ...req.body };
    saveDb();
    res.json(db.destinations[index]);
  });

  app.delete('/api/destinations/:id', (req: Request, res: Response) => {
    db.destinations = db.destinations.filter((d) => d.id !== req.params.id);
    saveDb();
    res.json({ success: true });
  });

  // Tours
  app.get('/api/tours', (req: Request, res: Response) => {
    let tours = [...db.tours];
    if (req.query.destination) {
      tours = tours.filter((t) => t.destinationSlug === req.query.destination || t.destination.toLowerCase().includes(String(req.query.destination).toLowerCase()));
    }
    if (req.query.tourType) {
      tours = tours.filter((t) => t.tourType === req.query.tourType);
    }
    if (req.query.status === 'published') {
      tours = tours.filter((t) => t.status === 'published');
    }
    res.json(tours);
  });

  app.get('/api/tours/:slug', (req: Request, res: Response) => {
    const tour = db.tours.find(
      (t) => t.slug === req.params.slug || t.id === req.params.slug
    );
    if (!tour) return res.status(404).json({ error: 'Tour package not found' });
    res.json(tour);
  });

  app.post('/api/tours', (req: Request, res: Response) => {
    const title = req.body.title || 'New Tour Package';
    const slug = req.body.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const newTour: Tour = {
      id: `tour-${Date.now()}`,
      slug,
      title,
      destination: req.body.destination || 'Skardu',
      destinationSlug: req.body.destinationSlug || 'skardu',
      duration: req.body.duration || '5 Days / 4 Nights',
      durationDays: Number(req.body.durationDays) || 5,
      price: Number(req.body.price) || 50000,
      currency: 'PKR',
      coverImage: req.body.coverImage || 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
      galleryImages: req.body.galleryImages || [],
      shortDescription: req.body.shortDescription || '',
      description: req.body.description || '',
      tourType: req.body.tourType || 'Family',
      itinerary: req.body.itinerary || [],
      included: req.body.included || [],
      excluded: req.body.excluded || [],
      accommodationInfo: req.body.accommodationInfo || '3-Star Standard Hotel',
      transportInfo: req.body.transportInfo || 'Private 4x4 Prado / Hiace',
      importantInfo: req.body.importantInfo || 'Valid original CNIC required.',
      cancellationPolicy: req.body.cancellationPolicy || 'Standard 7-day policy.',
      availability: req.body.availability || 'Available',
      status: req.body.status || 'published',
      isFeatured: req.body.isFeatured ?? false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    db.tours.push(newTour);
    saveDb();
    res.status(201).json(newTour);
  });

  app.put('/api/tours/:id', (req: Request, res: Response) => {
    const index = db.tours.findIndex((t) => t.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Tour not found' });
    db.tours[index] = {
      ...db.tours[index],
      ...req.body,
      updatedAt: new Date().toISOString()
    };
    saveDb();
    res.json(db.tours[index]);
  });

  app.delete('/api/tours/:id', (req: Request, res: Response) => {
    db.tours = db.tours.filter((t) => t.id !== req.params.id);
    saveDb();
    res.json({ success: true });
  });

  // Bookings
  app.get('/api/bookings', (req: Request, res: Response) => {
    if (req.query.userId) {
      const userBookings = db.bookings.filter((b) => b.userId === req.query.userId || b.customerEmail === req.query.email);
      return res.json(userBookings);
    }
    res.json(db.bookings);
  });

  app.get('/api/bookings/:ref', (req: Request, res: Response) => {
    const booking = db.bookings.find(
      (b) => b.reference === req.params.ref || b.id === req.params.ref
    );
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    res.json(booking);
  });

  app.post('/api/bookings', (req: Request, res: Response) => {
    const {
      customerName,
      customerEmail,
      customerPhone,
      pickupLocation,
      tourId,
      tourTitle,
      destination,
      travelDate,
      adults,
      children,
      basePricePerPerson,
      specialRequirements,
      userId
    } = req.body;

    if (!customerName || !customerPhone || !travelDate) {
      return res.status(400).json({ error: 'Missing required booking fields (Name, Phone, Travel Date)' });
    }

    const numAdults = Number(adults) || 1;
    const numChildren = Number(children) || 0;
    const totalTravelers = numAdults + numChildren;
    const unitPrice = Number(basePricePerPerson) || 50000;
    const totalAmount = unitPrice * totalTravelers;

    const newBooking: Booking = {
      id: `bk-${Date.now()}`,
      reference: generateReference('BK'),
      userId,
      customerName,
      customerEmail: customerEmail || 'guest@vtravels.com',
      customerPhone,
      pickupLocation: pickupLocation || 'Skardu Town',
      tourId: tourId || 'custom',
      tourTitle: tourTitle || 'Custom Tour Booking',
      destination: destination || 'Gilgit-Baltistan',
      travelDate,
      adults: numAdults,
      children: numChildren,
      totalTravelers,
      basePricePerPerson: unitPrice,
      totalAmount,
      specialRequirements: specialRequirements || '',
      status: 'Pending',
      internalNotes: '',
      createdAt: new Date().toISOString()
    };

    db.bookings.unshift(newBooking);
    saveDb();

    res.status(201).json({
      success: true,
      message: 'Booking request submitted successfully.',
      booking: newBooking
    });
  });

  app.put('/api/bookings/:id', (req: Request, res: Response) => {
    const index = db.bookings.findIndex((b) => b.id === req.params.id || b.reference === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Booking not found' });
    db.bookings[index] = {
      ...db.bookings[index],
      ...req.body,
      updatedAt: new Date().toISOString()
    };
    saveDb();
    res.json(db.bookings[index]);
  });

  // --- FLIGHTS API ---
  app.get('/api/flights', (req: Request, res: Response) => {
    let results = [...db.flights];
    const { from, to, date, cabinClass, directOnly, airline, maxPrice, sort } = req.query;

    if (from) {
      const fromLower = String(from).toLowerCase();
      results = results.filter(
        (f) =>
          f.departureCity.toLowerCase().includes(fromLower) ||
          f.departureAirportCode.toLowerCase().includes(fromLower) ||
          f.departureAirport.toLowerCase().includes(fromLower)
      );
    }

    if (to) {
      const toLower = String(to).toLowerCase();
      results = results.filter(
        (f) =>
          f.arrivalCity.toLowerCase().includes(toLower) ||
          f.arrivalAirportCode.toLowerCase().includes(toLower) ||
          f.arrivalAirport.toLowerCase().includes(toLower)
      );
    }

    if (cabinClass && cabinClass !== 'All') {
      results = results.filter((f) => f.cabinClass.toLowerCase() === String(cabinClass).toLowerCase());
    }

    if (directOnly === 'true' || directOnly === '1') {
      results = results.filter((f) => f.stops === 0);
    }

    if (airline) {
      const airLower = String(airline).toLowerCase();
      results = results.filter((f) => f.airline.toLowerCase().includes(airLower));
    }

    if (maxPrice) {
      results = results.filter((f) => f.price <= Number(maxPrice));
    }

    if (sort === 'cheapest') {
      results.sort((a, b) => a.price - b.price);
    } else if (sort === 'fastest') {
      results.sort((a, b) => a.durationMinutes - b.durationMinutes);
    } else if (sort === 'earliest') {
      results.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
    }

    res.json(results);
  });

  app.get('/api/flights/:id', (req: Request, res: Response) => {
    const flight = db.flights.find((f) => f.id === req.params.id || f.flightNumber === req.params.id);
    if (!flight) return res.status(404).json({ error: 'Flight not found' });
    res.json(flight);
  });

  app.post('/api/flights', (req: Request, res: Response) => {
    const newFlight: Flight = {
      id: `fl-${Date.now()}`,
      flightNumber: req.body.flightNumber || 'PK-999',
      airline: req.body.airline || 'PIA',
      airlineCode: req.body.airlineCode || 'PK',
      airlineLogo: req.body.airlineLogo || 'https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=120&q=80',
      departureCity: req.body.departureCity || 'Islamabad',
      departureAirport: req.body.departureAirport || 'Islamabad International Airport',
      departureAirportCode: req.body.departureAirportCode || 'ISB',
      departureTime: req.body.departureTime || '08:00',
      arrivalCity: req.body.arrivalCity || 'Skardu',
      arrivalAirport: req.body.arrivalAirport || 'Skardu International Airport',
      arrivalAirportCode: req.body.arrivalAirportCode || 'KDU',
      arrivalTime: req.body.arrivalTime || '09:10',
      duration: req.body.duration || '1h 10m',
      durationMinutes: Number(req.body.durationMinutes) || 70,
      stops: Number(req.body.stops) || 0,
      cabinClass: req.body.cabinClass || 'Economy',
      price: Number(req.body.price) || 18000,
      originalPrice: req.body.originalPrice ? Number(req.body.originalPrice) : undefined,
      seatsAvailable: Number(req.body.seatsAvailable) || 10,
      baggage: req.body.baggage || '20 kg Check-in + 7 kg Cabin',
      refundable: req.body.refundable ?? true,
      aircraft: req.body.aircraft || 'Airbus A320',
      mealIncluded: req.body.mealIncluded ?? true,
      featuredDeal: req.body.featuredDeal ?? false
    };
    db.flights.push(newFlight);
    saveDb();
    res.status(201).json(newFlight);
  });

  app.put('/api/flights/:id', (req: Request, res: Response) => {
    const index = db.flights.findIndex((f) => f.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Flight not found' });
    db.flights[index] = { ...db.flights[index], ...req.body };
    saveDb();
    res.json(db.flights[index]);
  });

  app.delete('/api/flights/:id', (req: Request, res: Response) => {
    db.flights = db.flights.filter((f) => f.id !== req.params.id);
    saveDb();
    res.json({ success: true });
  });

  // --- FLIGHT BOOKINGS API ---
  app.get('/api/flight-bookings', (req: Request, res: Response) => {
    if (req.query.userId || req.query.email) {
      const filtered = db.flightBookings.filter(
        (b) => b.userId === req.query.userId || b.contactEmail === req.query.email
      );
      return res.json(filtered);
    }
    res.json(db.flightBookings);
  });

  app.get('/api/flight-bookings/:ref', (req: Request, res: Response) => {
    const booking = db.flightBookings.find(
      (b) => b.reference === req.params.ref || b.id === req.params.ref || b.pnr === req.params.ref
    );
    if (!booking) return res.status(404).json({ error: 'Flight booking not found' });
    res.json(booking);
  });

  app.post('/api/flight-bookings', (req: Request, res: Response) => {
    const {
      flightId,
      tripType,
      departureDate,
      returnDate,
      passengers,
      contactName,
      contactEmail,
      contactPhone,
      paymentMethod,
      specialRequests,
      promoCode,
      userId
    } = req.body;

    const flight = db.flights.find((f) => f.id === flightId);
    if (!flight) return res.status(404).json({ error: 'Selected flight not found' });

    const pCount = (passengers && passengers.length > 0) ? passengers.length : 1;
    let baseTotal = flight.price * pCount;
    let discountAmount = 0;

    if (promoCode && (promoCode.toUpperCase() === 'WELCOME' || promoCode.toUpperCase() === 'SKARDU2026')) {
      discountAmount = promoCode.toUpperCase() === 'WELCOME' ? 500 : 1500;
    }
    const finalAmount = Math.max(0, baseTotal - discountAmount);

    const randomPnr = 'PK' + Math.floor(100000 + Math.random() * 900000);
    const newBooking: FlightBooking = {
      id: `fbk-${Date.now()}`,
      reference: generateReference('FL-'),
      pnr: randomPnr,
      userId,
      flightId,
      flight,
      tripType: tripType || 'one-way',
      departureDate: departureDate || new Date().toISOString().split('T')[0],
      returnDate,
      passengers: passengers || [
        {
          title: 'Mr',
          firstName: contactName ? contactName.split(' ')[0] : 'Passenger',
          lastName: contactName ? (contactName.split(' ')[1] || 'Khan') : '1',
          cnicOrPassport: '37405-1122334-1',
          seatNumber: '12A'
        }
      ],
      contactName: contactName || 'Passenger',
      contactEmail: contactEmail || 'traveler@vtravels.com',
      contactPhone: contactPhone || '+92 300 0000000',
      totalAmount: finalAmount,
      discountAmount: discountAmount > 0 ? discountAmount : undefined,
      promoCode: discountAmount > 0 ? promoCode : undefined,
      paymentMethod: paymentMethod || 'EasyPaisa',
      paymentStatus: 'Paid',
      bookingStatus: 'Confirmed',
      specialRequests,
      eTicketIssued: true,
      createdAt: new Date().toISOString()
    };

    // Decrease seat availability
    flight.seatsAvailable = Math.max(0, flight.seatsAvailable - pCount);

    db.flightBookings.unshift(newBooking);
    saveDb();

    res.status(201).json({
      success: true,
      message: 'Flight e-ticket booked successfully.',
      booking: newBooking
    });
  });

  app.put('/api/flight-bookings/:id', (req: Request, res: Response) => {
    const idx = db.flightBookings.findIndex((b) => b.id === req.params.id || b.reference === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Flight booking not found' });
    db.flightBookings[idx] = { ...db.flightBookings[idx], ...req.body };
    saveDb();
    res.json(db.flightBookings[idx]);
  });

  // --- BUSES API ---
  app.get('/api/buses', (req: Request, res: Response) => {
    let results = [...db.buses];
    const { from, to, date, operator, busType, maxPrice, sort } = req.query;

    if (from) {
      const fromLower = String(from).toLowerCase();
      results = results.filter(
        (b) =>
          b.departureCity.toLowerCase().includes(fromLower) ||
          b.departureTerminal.toLowerCase().includes(fromLower)
      );
    }

    if (to) {
      const toLower = String(to).toLowerCase();
      results = results.filter(
        (b) =>
          b.arrivalCity.toLowerCase().includes(toLower) ||
          b.arrivalTerminal.toLowerCase().includes(toLower)
      );
    }

    if (operator) {
      const opLower = String(operator).toLowerCase();
      results = results.filter((b) => b.operator.toLowerCase().includes(opLower));
    }

    if (busType && busType !== 'All') {
      results = results.filter((b) => b.busType.toLowerCase() === String(busType).toLowerCase());
    }

    if (maxPrice) {
      results = results.filter((b) => b.price <= Number(maxPrice));
    }

    if (sort === 'cheapest') {
      results.sort((a, b) => a.price - b.price);
    } else if (sort === 'rating') {
      results.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'earliest') {
      results.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
    }

    res.json(results);
  });

  app.get('/api/buses/:id', (req: Request, res: Response) => {
    const bus = db.buses.find((b) => b.id === req.params.id);
    if (!bus) return res.status(404).json({ error: 'Bus not found' });
    res.json(bus);
  });

  app.post('/api/buses', (req: Request, res: Response) => {
    const newBus: Bus = {
      id: `bus-${Date.now()}`,
      operator: req.body.operator || 'Faisal Movers',
      operatorLogo: req.body.operatorLogo || 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=120&q=80',
      busType: req.body.busType || 'Executive AC',
      departureCity: req.body.departureCity || 'Rawalpindi / Islamabad',
      departureTerminal: req.body.departureTerminal || 'Faizabad Terminal',
      departureTime: req.body.departureTime || '19:00',
      arrivalCity: req.body.arrivalCity || 'Skardu',
      arrivalTerminal: req.body.arrivalTerminal || 'Gamba Bazar Station',
      arrivalTime: req.body.arrivalTime || '11:00 (Next Day)',
      duration: req.body.duration || '16h 00m',
      price: Number(req.body.price) || 4500,
      originalPrice: req.body.originalPrice ? Number(req.body.originalPrice) : undefined,
      totalSeats: Number(req.body.totalSeats) || 36,
      availableSeatsCount: Number(req.body.availableSeatsCount) || 20,
      bookedSeats: req.body.bookedSeats || [],
      femaleOnlySeats: req.body.femaleOnlySeats || ['1', '2', '3', '4'],
      rating: Number(req.body.rating) || 4.8,
      reviewsCount: Number(req.body.reviewsCount) || 120,
      amenities: req.body.amenities || ['AC', 'WiFi', 'Charging Port', 'Snacks'],
      cancellationPolicy: req.body.cancellationPolicy || 'Standard 12h cancellation policy.',
      viaRoute: req.body.viaRoute || 'Via Hazara Motorway & Skardu Expressway'
    };
    db.buses.push(newBus);
    saveDb();
    res.status(201).json(newBus);
  });

  app.put('/api/buses/:id', (req: Request, res: Response) => {
    const idx = db.buses.findIndex((b) => b.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Bus not found' });
    db.buses[idx] = { ...db.buses[idx], ...req.body };
    saveDb();
    res.json(db.buses[idx]);
  });

  app.delete('/api/buses/:id', (req: Request, res: Response) => {
    db.buses = db.buses.filter((b) => b.id !== req.params.id);
    saveDb();
    res.json({ success: true });
  });

  // --- BUS BOOKINGS API ---
  app.get('/api/bus-bookings', (req: Request, res: Response) => {
    if (req.query.userId || req.query.email) {
      const filtered = db.busBookings.filter(
        (b) => b.userId === req.query.userId || b.passengerEmail === req.query.email
      );
      return res.json(filtered);
    }
    res.json(db.busBookings);
  });

  app.get('/api/bus-bookings/:ref', (req: Request, res: Response) => {
    const booking = db.busBookings.find(
      (b) => b.reference === req.params.ref || b.id === req.params.ref || b.ticketNumber === req.params.ref
    );
    if (!booking) return res.status(404).json({ error: 'Bus booking not found' });
    res.json(booking);
  });

  app.post('/api/bus-bookings', (req: Request, res: Response) => {
    const {
      busId,
      travelDate,
      selectedSeats,
      passengerName,
      passengerCnic,
      passengerPhone,
      passengerEmail,
      passengerGender,
      boardingTerminal,
      droppingTerminal,
      paymentMethod,
      promoCode,
      userId
    } = req.body;

    const bus = db.buses.find((b) => b.id === busId);
    if (!bus) return res.status(404).json({ error: 'Bus not found' });

    const seatList: string[] = (selectedSeats && selectedSeats.length > 0) ? selectedSeats : ['7'];
    let baseTotal = bus.price * seatList.length;
    let discountAmount = 0;

    if (promoCode && (promoCode.toUpperCase() === 'WELCOME' || promoCode.toUpperCase() === 'SKARDU2026')) {
      discountAmount = promoCode.toUpperCase() === 'WELCOME' ? 500 : 1000;
    }
    const finalAmount = Math.max(0, baseTotal - discountAmount);

    const ticketNum = 'TK-' + Math.floor(10000 + Math.random() * 90000);
    const newBooking: BusBooking = {
      id: `bbk-${Date.now()}`,
      reference: generateReference('BS-'),
      ticketNumber: ticketNum,
      userId,
      busId,
      bus,
      travelDate: travelDate || new Date().toISOString().split('T')[0],
      selectedSeats: seatList,
      passengerName: passengerName || 'Passenger',
      passengerCnic: passengerCnic || '37405-0000000-1',
      passengerPhone: passengerPhone || '+92 300 0000000',
      passengerEmail: passengerEmail || 'traveler@vtravels.com',
      passengerGender: passengerGender || 'Male',
      boardingTerminal: boardingTerminal || bus.departureTerminal,
      droppingTerminal: droppingTerminal || bus.arrivalTerminal,
      totalAmount: finalAmount,
      discountAmount: discountAmount > 0 ? discountAmount : undefined,
      promoCode: discountAmount > 0 ? promoCode : undefined,
      paymentMethod: paymentMethod || 'EasyPaisa',
      paymentStatus: 'Paid',
      bookingStatus: 'Confirmed',
      eTicketIssued: true,
      createdAt: new Date().toISOString()
    };

    // Mark seats as booked
    bus.bookedSeats = Array.from(new Set([...bus.bookedSeats, ...seatList]));
    bus.availableSeatsCount = Math.max(0, bus.totalSeats - bus.bookedSeats.length);

    db.busBookings.unshift(newBooking);
    saveDb();

    res.status(201).json({
      success: true,
      message: 'Bus ticket confirmed successfully.',
      booking: newBooking
    });
  });

  app.put('/api/bus-bookings/:id', (req: Request, res: Response) => {
    const idx = db.busBookings.findIndex((b) => b.id === req.params.id || b.reference === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Bus booking not found' });
    db.busBookings[idx] = { ...db.busBookings[idx], ...req.body };
    saveDb();
    res.json(db.busBookings[idx]);
  });

  // --- VISAS API ---
  app.get('/api/visas', (req: Request, res: Response) => {
    res.json(db.visaServices);
  });

  app.get('/api/visas/:id', (req: Request, res: Response) => {
    const visa = db.visaServices.find((v) => v.id === req.params.id);
    if (!visa) return res.status(404).json({ error: 'Visa service not found' });
    res.json(visa);
  });

  app.get('/api/visa-applications', (req: Request, res: Response) => {
    if (req.query.userId || req.query.email) {
      const filtered = db.visaApplications.filter(
        (v) => v.userId === req.query.userId || v.email === req.query.email
      );
      return res.json(filtered);
    }
    res.json(db.visaApplications);
  });

  app.post('/api/visa-applications', (req: Request, res: Response) => {
    const {
      visaServiceId,
      applicantName,
      passportNumber,
      passportExpiry,
      dob,
      nationality,
      email,
      phone,
      travelDate,
      numberOfApplicants,
      notes,
      userId
    } = req.body;

    const visa = db.visaServices.find((v) => v.id === visaServiceId) || db.visaServices[0];
    const appCount = Number(numberOfApplicants) || 1;
    const totalAmount = visa.pricePKR * appCount;

    const newApp: VisaApplication = {
      id: `va-${Date.now()}`,
      reference: generateReference('VS-'),
      userId,
      visaServiceId: visa.id,
      country: visa.country,
      visaType: visa.visaType,
      applicantName: applicantName || 'Applicant',
      passportNumber: passportNumber || 'A00000000',
      passportExpiry: passportExpiry || '2030-01-01',
      dob: dob || '1995-01-01',
      nationality: nationality || 'Pakistani',
      email: email || 'applicant@vtravels.com',
      phone: phone || '+92 300 0000000',
      travelDate: travelDate || new Date().toISOString().split('T')[0],
      numberOfApplicants: appCount,
      totalAmount,
      status: 'Confirmed',
      notes: notes || '',
      createdAt: new Date().toISOString()
    };

    db.visaApplications.unshift(newApp);
    saveDb();

    res.status(201).json({
      success: true,
      message: 'Visa application filed successfully.',
      application: newApp
    });
  });

  // --- PROMO CODE VALIDATOR ---
  app.post('/api/promo/validate', (req: Request, res: Response) => {
    const { code } = req.body;
    const clean = String(code || '').trim().toUpperCase();

    if (clean === 'WELCOME') {
      return res.json({ valid: true, code: 'WELCOME', discount: 500, description: 'PKR 500 off on first app booking!' });
    }
    if (clean === 'SKARDU2026') {
      return res.json({ valid: true, code: 'SKARDU2026', discount: 1500, description: 'Special PKR 1,500 off on Gilgit-Baltistan & Skardu routes!' });
    }
    if (clean === 'SUMMERDEAL') {
      return res.json({ valid: true, code: 'SUMMERDEAL', discount: 1000, description: 'PKR 1,000 summer discount applied!' });
    }
    res.status(400).json({ valid: false, message: 'Invalid or expired promo code. Try "WELCOME" or "SKARDU2026".' });
  });

  // Airline Requests
  app.get('/api/requests/airline', (req: Request, res: Response) => {
    res.json(db.airlineRequests);
  });

  app.post('/api/requests/airline', (req: Request, res: Response) => {
    const newReq: AirlineRequest = {
      id: `air-${Date.now()}`,
      reference: generateReference('AR'),
      userId: req.body.userId,
      passengerName: req.body.passengerName,
      phone: req.body.phone,
      email: req.body.email || '',
      departureCity: req.body.departureCity,
      arrivalCity: req.body.arrivalCity,
      departureDate: req.body.departureDate,
      returnDate: req.body.returnDate,
      passengers: Number(req.body.passengers) || 1,
      travelClass: req.body.travelClass || 'Economy',
      specialRequirements: req.body.specialRequirements || '',
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    db.airlineRequests.unshift(newReq);
    saveDb();
    res.status(201).json({ success: true, request: newReq });
  });

  app.put('/api/requests/airline/:id', (req: Request, res: Response) => {
    const idx = db.airlineRequests.findIndex((r) => r.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Request not found' });
    db.airlineRequests[idx] = { ...db.airlineRequests[idx], ...req.body };
    saveDb();
    res.json(db.airlineRequests[idx]);
  });

  // Hotel Requests
  app.get('/api/requests/hotel', (req: Request, res: Response) => {
    res.json(db.hotelRequests);
  });

  app.post('/api/requests/hotel', (req: Request, res: Response) => {
    const newReq: HotelRequest = {
      id: `htl-${Date.now()}`,
      reference: generateReference('HR'),
      userId: req.body.userId,
      customerName: req.body.customerName,
      phone: req.body.phone,
      email: req.body.email || '',
      destination: req.body.destination,
      checkIn: req.body.checkIn,
      checkOut: req.body.checkOut,
      guests: Number(req.body.guests) || 2,
      rooms: Number(req.body.rooms) || 1,
      hotelPreference: req.body.hotelPreference || '3-Star Standard',
      budgetPKR: req.body.budgetPKR ? Number(req.body.budgetPKR) : undefined,
      notes: req.body.notes || '',
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    db.hotelRequests.unshift(newReq);
    saveDb();
    res.status(201).json({ success: true, request: newReq });
  });

  app.put('/api/requests/hotel/:id', (req: Request, res: Response) => {
    const idx = db.hotelRequests.findIndex((r) => r.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Request not found' });
    db.hotelRequests[idx] = { ...db.hotelRequests[idx], ...req.body };
    saveDb();
    res.json(db.hotelRequests[idx]);
  });

  // Transport Requests
  app.get('/api/requests/transport', (req: Request, res: Response) => {
    res.json(db.transportRequests);
  });

  app.post('/api/requests/transport', (req: Request, res: Response) => {
    const newReq: TransportRequest = {
      id: `trp-${Date.now()}`,
      reference: generateReference('TR'),
      userId: req.body.userId,
      customerName: req.body.customerName,
      phone: req.body.phone,
      email: req.body.email || '',
      vehicleType: req.body.vehicleType || 'Toyota Prado 4x4',
      pickup: req.body.pickup,
      dropoff: req.body.dropoff,
      date: req.body.date,
      time: req.body.time,
      passengers: Number(req.body.passengers) || 1,
      driverRequired: req.body.driverRequired ?? true,
      notes: req.body.notes || '',
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    db.transportRequests.unshift(newReq);
    saveDb();
    res.status(201).json({ success: true, request: newReq });
  });

  app.put('/api/requests/transport/:id', (req: Request, res: Response) => {
    const idx = db.transportRequests.findIndex((r) => r.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Request not found' });
    db.transportRequests[idx] = { ...db.transportRequests[idx], ...req.body };
    saveDb();
    res.json(db.transportRequests[idx]);
  });

  // Custom Trip Requests
  app.get('/api/requests/custom-trip', (req: Request, res: Response) => {
    res.json(db.customTripRequests);
  });

  app.post('/api/requests/custom-trip', (req: Request, res: Response) => {
    const newReq: CustomTripRequest = {
      id: `ct-${Date.now()}`,
      reference: generateReference('CT'),
      userId: req.body.userId,
      customerName: req.body.customerName,
      phone: req.body.phone,
      email: req.body.email || '',
      departureCity: req.body.departureCity || 'Islamabad',
      destinations: req.body.destinations || ['Skardu', 'Hunza'],
      travelDate: req.body.travelDate,
      durationDays: Number(req.body.durationDays) || 5,
      travelers: Number(req.body.travelers) || 2,
      budgetPerPersonPKR: Number(req.body.budgetPerPersonPKR) || 50000,
      accommodationPreference: req.body.accommodationPreference || 'Standard',
      transportPreference: req.body.transportPreference || '4x4 Prado',
      tourType: req.body.tourType || 'Private Family',
      specialRequirements: req.body.specialRequirements || '',
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    db.customTripRequests.unshift(newReq);
    saveDb();
    res.status(201).json({ success: true, request: newReq });
  });

  app.put('/api/requests/custom-trip/:id', (req: Request, res: Response) => {
    const idx = db.customTripRequests.findIndex((r) => r.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Request not found' });
    db.customTripRequests[idx] = { ...db.customTripRequests[idx], ...req.body };
    saveDb();
    res.json(db.customTripRequests[idx]);
  });

  // Contact Messages
  app.get('/api/contact', (req: Request, res: Response) => {
    res.json(db.contactMessages);
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const msg: ContactMessage = {
      id: `msg-${Date.now()}`,
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone || '',
      subject: req.body.subject || 'General Inquiry',
      message: req.body.message,
      status: 'unread',
      createdAt: new Date().toISOString()
    };
    db.contactMessages.unshift(msg);
    saveDb();
    res.status(201).json({ success: true, message: 'Your message has been received.' });
  });

  // Reviews
  app.get('/api/reviews', (req: Request, res: Response) => {
    const isAdmin = req.query.admin === 'true';
    if (isAdmin) {
      return res.json(db.reviews);
    }
    const approved = db.reviews.filter((r) => r.approved);
    res.json(approved);
  });

  app.post('/api/reviews', (req: Request, res: Response) => {
    const newRev: Review = {
      id: `rev-${Date.now()}`,
      tourId: req.body.tourId,
      tourName: req.body.tourName,
      customerName: req.body.customerName,
      location: req.body.location,
      rating: Number(req.body.rating) || 5,
      reviewText: req.body.reviewText,
      date: new Date().toISOString().split('T')[0],
      approved: false // Requires admin approval
    };
    db.reviews.unshift(newRev);
    saveDb();
    res.status(201).json({ success: true, message: 'Review submitted for moderation.', review: newRev });
  });

  app.put('/api/reviews/:id', (req: Request, res: Response) => {
    const idx = db.reviews.findIndex((r) => r.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Review not found' });
    db.reviews[idx] = { ...db.reviews[idx], ...req.body };
    saveDb();
    res.json(db.reviews[idx]);
  });

  // FAQs
  app.get('/api/faqs', (req: Request, res: Response) => {
    res.json(db.faqs);
  });

  app.post('/api/faqs', (req: Request, res: Response) => {
    const newFaq: FAQ = {
      id: `faq-${Date.now()}`,
      category: req.body.category || 'General',
      question: req.body.question,
      answer: req.body.answer
    };
    db.faqs.push(newFaq);
    saveDb();
    res.status(201).json(newFaq);
  });

  // Auth Endpoints
  app.post('/api/auth/login', (req: Request, res: Response) => {
    const { email, password } = req.body;
    const cleanEmail = String(email || '').trim().toLowerCase();

    // Check for admin
    if (cleanEmail === 'vtravels794@gmail.com' || cleanEmail === 'admin@vtravels.com') {
      const adminUser: User = {
        id: 'usr-admin',
        name: 'V Travels Admin',
        email: 'vtravels794@gmail.com',
        phone: '+92 348 4511415',
        role: 'admin'
      };
      return res.json({ success: true, user: adminUser });
    }

    let existing = db.users.find((u) => u.email.toLowerCase() === cleanEmail);
    if (!existing) {
      existing = {
        id: `usr-${Date.now()}`,
        name: cleanEmail.split('@')[0] || 'Traveler',
        email: cleanEmail,
        phone: '+92 300 0000000',
        role: 'customer',
        createdAt: new Date().toISOString()
      };
      db.users.push(existing);
      saveDb();
    }
    res.json({ success: true, user: existing });
  });

  app.post('/api/auth/register', (req: Request, res: Response) => {
    const { name, email, phone } = req.body;
    const cleanEmail = String(email || '').trim().toLowerCase();

    const existing = db.users.find((u) => u.email.toLowerCase() === cleanEmail);
    if (existing) {
      return res.status(400).json({ error: 'An account with this email already exists.' });
    }

    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: name || 'Traveler',
      email: cleanEmail,
      phone: phone || '',
      role: 'customer',
      createdAt: new Date().toISOString()
    };
    db.users.push(newUser);
    saveDb();
    res.status(201).json({ success: true, user: newUser });
  });

  // Admin Statistics
  app.get('/api/stats', (req: Request, res: Response) => {
    const totalBookings = db.bookings.length;
    const pendingBookings = db.bookings.filter((b) => b.status === 'Pending').length;
    const confirmedBookings = db.bookings.filter((b) => b.status === 'Confirmed').length;
    
    const tourRevenue = db.bookings
      .filter((b) => b.status === 'Confirmed' || b.status === 'Completed')
      .reduce((sum, b) => sum + b.totalAmount, 0);

    const flightRevenue = db.flightBookings
      .filter((b) => b.paymentStatus === 'Paid' || b.bookingStatus === 'Confirmed')
      .reduce((sum, b) => sum + b.totalAmount, 0);

    const busRevenue = db.busBookings
      .filter((b) => b.paymentStatus === 'Paid' || b.bookingStatus === 'Confirmed')
      .reduce((sum, b) => sum + b.totalAmount, 0);

    const visaRevenue = db.visaApplications
      .filter((b) => b.status === 'Confirmed' || b.status === 'Completed')
      .reduce((sum, b) => sum + b.totalAmount, 0);

    const totalRevenue = tourRevenue + flightRevenue + busRevenue + visaRevenue;
    const totalCustomers = db.users.filter((u) => u.role === 'customer').length;
    
    const totalFlightBookings = db.flightBookings.length;
    const totalBusBookings = db.busBookings.length;
    const totalVisaApps = db.visaApplications.length;

    const totalAirlineRequests = db.airlineRequests.length;
    const totalHotelRequests = db.hotelRequests.length;
    const totalTransportRequests = db.transportRequests.length;
    const totalCustomRequests = db.customTripRequests.length;
    
    const pendingInquiries =
      db.airlineRequests.filter((r) => r.status === 'Pending').length +
      db.hotelRequests.filter((r) => r.status === 'Pending').length +
      db.transportRequests.filter((r) => r.status === 'Pending').length +
      db.customTripRequests.filter((r) => r.status === 'Pending').length;

    res.json({
      totalBookings: totalBookings + totalFlightBookings + totalBusBookings,
      pendingBookings,
      confirmedBookings,
      totalRevenue,
      tourRevenue,
      flightRevenue,
      busRevenue,
      visaRevenue,
      totalFlightBookings,
      totalBusBookings,
      totalVisaApps,
      totalCustomers,
      pendingInquiries,
      requestsBreakdown: {
        airline: totalAirlineRequests,
        hotel: totalHotelRequests,
        transport: totalTransportRequests,
        custom: totalCustomRequests
      }
    });
  });

  // Sitemap generator
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = process.env.APP_URL || 'https://vtravels.com';
    let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${baseUrl}/</loc><changefreq>daily</changefreq><priority>1.0</priority></url>
  <url><loc>${baseUrl}/tours</loc><changefreq>daily</changefreq><priority>0.9</priority></url>
  <url><loc>${baseUrl}/destinations</loc><changefreq>weekly</changefreq><priority>0.9</priority></url>
  <url><loc>${baseUrl}/airline-tickets</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>${baseUrl}/hotels</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>${baseUrl}/transport</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>${baseUrl}/custom-trip</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>${baseUrl}/about</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>
  <url><loc>${baseUrl}/contact</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>`;

    db.tours.forEach((t) => {
      xml += `\n  <url><loc>${baseUrl}/tours/${t.slug}</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>`;
    });

    db.destinations.forEach((d) => {
      xml += `\n  <url><loc>${baseUrl}/destinations/${d.slug}</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>`;
    });

    xml += `\n</urlset>`;
    res.header('Content-Type', 'text/xml');
    res.send(xml);
  });

  // Robots.txt
  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = process.env.APP_URL || 'https://vtravels.com';
    res.type('text/plain');
    res.send(`User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /dashboard\nSitemap: ${baseUrl}/sitemap.xml`);
  });

  // --- VITE / STATIC MIDDLEWARE ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[V Travels] Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
