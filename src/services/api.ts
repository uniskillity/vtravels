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
  Review,
  FAQ,
  Flight,
  FlightBooking,
  Bus,
  BusBooking,
  VisaService,
  VisaApplication
} from '../types';

async function fetchJson<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers
    },
    ...options
  });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error || errData.message || `API error ${res.status}`);
  }
  return res.json();
}

export const apiService = {
  // Settings
  getSettings: () => fetchJson<CompanySettings>('/api/settings'),
  updateSettings: (settings: Partial<CompanySettings>) =>
    fetchJson<CompanySettings>('/api/settings', {
      method: 'PUT',
      body: JSON.stringify(settings)
    }),

  // Destinations
  getDestinations: () => fetchJson<Destination[]>('/api/destinations'),
  getDestinationBySlug: (slug: string) => fetchJson<Destination>(`/api/destinations/${slug}`),
  createDestination: (dest: Partial<Destination>) =>
    fetchJson<Destination>('/api/destinations', { method: 'POST', body: JSON.stringify(dest) }),
  updateDestination: (id: string, dest: Partial<Destination>) =>
    fetchJson<Destination>(`/api/destinations/${id}`, { method: 'PUT', body: JSON.stringify(dest) }),
  deleteDestination: (id: string) =>
    fetchJson<{ success: boolean }>(`/api/destinations/${id}`, { method: 'DELETE' }),

  // Tours
  getTours: (params?: { destination?: string; tourType?: string; status?: string }) => {
    const query = new URLSearchParams();
    if (params?.destination) query.append('destination', params.destination);
    if (params?.tourType) query.append('tourType', params.tourType);
    if (params?.status) query.append('status', params.status);
    return fetchJson<Tour[]>(`/api/tours?${query.toString()}`);
  },
  getTourBySlug: (slug: string) => fetchJson<Tour>(`/api/tours/${slug}`),
  createTour: (tour: Partial<Tour>) =>
    fetchJson<Tour>('/api/tours', { method: 'POST', body: JSON.stringify(tour) }),
  updateTour: (id: string, tour: Partial<Tour>) =>
    fetchJson<Tour>(`/api/tours/${id}`, { method: 'PUT', body: JSON.stringify(tour) }),
  deleteTour: (id: string) =>
    fetchJson<{ success: boolean }>(`/api/tours/${id}`, { method: 'DELETE' }),

  // Bookings
  getBookings: (userId?: string, email?: string) => {
    const q = new URLSearchParams();
    if (userId) q.append('userId', userId);
    if (email) q.append('email', email);
    return fetchJson<Booking[]>(`/api/bookings?${q.toString()}`);
  },
  getBookingByRef: (ref: string) => fetchJson<Booking>(`/api/bookings/${ref}`),
  createBooking: (bookingData: any) =>
    fetchJson<{ success: boolean; message: string; booking: Booking }>('/api/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData)
    }),
  updateBooking: (id: string, data: Partial<Booking>) =>
    fetchJson<Booking>(`/api/bookings/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  // --- FLIGHTS ---
  getFlights: (params?: {
    from?: string;
    to?: string;
    date?: string;
    cabinClass?: string;
    directOnly?: boolean;
    airline?: string;
    maxPrice?: number;
    sort?: string;
  }) => {
    const q = new URLSearchParams();
    if (params?.from) q.append('from', params.from);
    if (params?.to) q.append('to', params.to);
    if (params?.date) q.append('date', params.date);
    if (params?.cabinClass) q.append('cabinClass', params.cabinClass);
    if (params?.directOnly) q.append('directOnly', 'true');
    if (params?.airline) q.append('airline', params.airline);
    if (params?.maxPrice) q.append('maxPrice', String(params.maxPrice));
    if (params?.sort) q.append('sort', params.sort);
    return fetchJson<Flight[]>(`/api/flights?${q.toString()}`);
  },
  getFlightById: (id: string) => fetchJson<Flight>(`/api/flights/${id}`),
  createFlight: (flight: Partial<Flight>) =>
    fetchJson<Flight>('/api/flights', { method: 'POST', body: JSON.stringify(flight) }),
  updateFlight: (id: string, flight: Partial<Flight>) =>
    fetchJson<Flight>(`/api/flights/${id}`, { method: 'PUT', body: JSON.stringify(flight) }),
  deleteFlight: (id: string) =>
    fetchJson<{ success: boolean }>(`/api/flights/${id}`, { method: 'DELETE' }),

  getFlightBookings: (userId?: string, email?: string) => {
    const q = new URLSearchParams();
    if (userId) q.append('userId', userId);
    if (email) q.append('email', email);
    return fetchJson<FlightBooking[]>(`/api/flight-bookings?${q.toString()}`);
  },
  getFlightBookingByRef: (ref: string) => fetchJson<FlightBooking>(`/api/flight-bookings/${ref}`),
  createFlightBooking: (data: any) =>
    fetchJson<{ success: boolean; message: string; booking: FlightBooking }>('/api/flight-bookings', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
  updateFlightBooking: (id: string, data: Partial<FlightBooking>) =>
    fetchJson<FlightBooking>(`/api/flight-bookings/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  // --- BUSES ---
  getBuses: (params?: {
    from?: string;
    to?: string;
    date?: string;
    operator?: string;
    busType?: string;
    maxPrice?: number;
    sort?: string;
  }) => {
    const q = new URLSearchParams();
    if (params?.from) q.append('from', params.from);
    if (params?.to) q.append('to', params.to);
    if (params?.date) q.append('date', params.date);
    if (params?.operator) q.append('operator', params.operator);
    if (params?.busType) q.append('busType', params.busType);
    if (params?.maxPrice) q.append('maxPrice', String(params.maxPrice));
    if (params?.sort) q.append('sort', params.sort);
    return fetchJson<Bus[]>(`/api/buses?${q.toString()}`);
  },
  getBusById: (id: string) => fetchJson<Bus>(`/api/buses/${id}`),
  createBus: (bus: Partial<Bus>) =>
    fetchJson<Bus>('/api/buses', { method: 'POST', body: JSON.stringify(bus) }),
  updateBus: (id: string, bus: Partial<Bus>) =>
    fetchJson<Bus>(`/api/buses/${id}`, { method: 'PUT', body: JSON.stringify(bus) }),
  deleteBus: (id: string) =>
    fetchJson<{ success: boolean }>(`/api/buses/${id}`, { method: 'DELETE' }),

  getBusBookings: (userId?: string, email?: string) => {
    const q = new URLSearchParams();
    if (userId) q.append('userId', userId);
    if (email) q.append('email', email);
    return fetchJson<BusBooking[]>(`/api/bus-bookings?${q.toString()}`);
  },
  getBusBookingByRef: (ref: string) => fetchJson<BusBooking>(`/api/bus-bookings/${ref}`),
  createBusBooking: (data: any) =>
    fetchJson<{ success: boolean; message: string; booking: BusBooking }>('/api/bus-bookings', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
  updateBusBooking: (id: string, data: Partial<BusBooking>) =>
    fetchJson<BusBooking>(`/api/bus-bookings/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  // --- VISAS ---
  getVisas: () => fetchJson<VisaService[]>('/api/visas'),
  getVisaById: (id: string) => fetchJson<VisaService>(`/api/visas/${id}`),
  getVisaApplications: (userId?: string, email?: string) => {
    const q = new URLSearchParams();
    if (userId) q.append('userId', userId);
    if (email) q.append('email', email);
    return fetchJson<VisaApplication[]>(`/api/visa-applications?${q.toString()}`);
  },
  createVisaApplication: (data: any) =>
    fetchJson<{ success: boolean; message: string; application: VisaApplication }>('/api/visa-applications', {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  // --- PROMO CODE ---
  validatePromo: (code: string) =>
    fetchJson<{ valid: boolean; code: string; discount: number; description: string }>('/api/promo/validate', {
      method: 'POST',
      body: JSON.stringify({ code })
    }),

  // Requests
  getAirlineRequests: () => fetchJson<AirlineRequest[]>('/api/requests/airline'),
  createAirlineRequest: (data: any) =>
    fetchJson<{ success: boolean; request: AirlineRequest }>('/api/requests/airline', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
  updateAirlineRequest: (id: string, data: Partial<AirlineRequest>) =>
    fetchJson<AirlineRequest>(`/api/requests/airline/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  getHotelRequests: () => fetchJson<HotelRequest[]>('/api/requests/hotel'),
  createHotelRequest: (data: any) =>
    fetchJson<{ success: boolean; request: HotelRequest }>('/api/requests/hotel', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
  updateHotelRequest: (id: string, data: Partial<HotelRequest>) =>
    fetchJson<HotelRequest>(`/api/requests/hotel/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  getTransportRequests: () => fetchJson<TransportRequest[]>('/api/requests/transport'),
  createTransportRequest: (data: any) =>
    fetchJson<{ success: boolean; request: TransportRequest }>('/api/requests/transport', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
  updateTransportRequest: (id: string, data: Partial<TransportRequest>) =>
    fetchJson<TransportRequest>(`/api/requests/transport/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  getCustomTripRequests: () => fetchJson<CustomTripRequest[]>('/api/requests/custom-trip'),
  createCustomTripRequest: (data: any) =>
    fetchJson<{ success: boolean; request: CustomTripRequest }>('/api/requests/custom-trip', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
  updateCustomTripRequest: (id: string, data: Partial<CustomTripRequest>) =>
    fetchJson<CustomTripRequest>(`/api/requests/custom-trip/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  // Contact
  getContactMessages: () => fetchJson<ContactMessage[]>('/api/contact'),
  submitContact: (data: any) =>
    fetchJson<{ success: boolean; message: string }>('/api/contact', {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  // Reviews
  getReviews: (isAdmin = false) => fetchJson<Review[]>(`/api/reviews?admin=${isAdmin}`),
  submitReview: (data: any) =>
    fetchJson<{ success: boolean; message: string; review: Review }>('/api/reviews', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
  updateReview: (id: string, data: Partial<Review>) =>
    fetchJson<Review>(`/api/reviews/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  // FAQs
  getFAQs: () => fetchJson<FAQ[]>('/api/faqs'),
  createFAQ: (data: Partial<FAQ>) =>
    fetchJson<FAQ>('/api/faqs', { method: 'POST', body: JSON.stringify(data) }),

  // Admin Stats
  getStats: () => fetchJson<any>('/api/stats')
};

