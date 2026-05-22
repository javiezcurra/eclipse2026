import type { CarRental } from './types';

export const cars: CarRental[] = [
  {
    id: 'sorianos-rental',
    provider: 'Enterprise',
    vehicleClass: 'Luxury car',
    vehicleModel: 'Opel Vivaro or similar (7-seater)',
    confirmation: '2112404735COUNT',
    driver: 'Javier Ezcurra',
    phone: '+34 971 26 6001',
    coords: [39.5517, 2.7388], // PMI airport
    pickupLocationName: 'Palma de Mallorca Airport',
    pickupLocationAddress: 'Carrer del Canal de Sant Jordi 39, Llevant Palma, 07199 Spain',
    mapQuery: 'Enterprise Rent-A-Car, Palma de Mallorca Airport',
    pickupDate: '2026-08-09',
    pickupTime: '19:00',
    dropoffDate: '2026-08-14',
    dropoffTime: '15:00',
    families: ['sorianos'],
    status: 'booked',
    notes: '7-seater van — covers Sorianos plus other travelers without their own car (Hykers when in Mallorca, Gemma, Vani).',
  },
  {
    id: 'wheelocks-rental',
    provider: 'National',
    vehicleClass: 'Intermediate Auto',
    vehicleModel: 'Seat Toledo or similar (4-door sedan)',
    confirmation: '1693529068',
    coords: [39.5517, 2.7388], // PMI offsite branch — shuttle from terminal
    pickupLocationName: 'National — Palma de Mallorca Airport (offsite)',
    pickupLocationAddress: 'Carrer del Canal de Sant Jordi, Llevant Palma',
    mapQuery: 'National Car Rental, Palma de Mallorca Airport',
    pickupDate: '2026-08-09',
    pickupTime: '11:30',
    dropoffDate: '2026-08-14',
    dropoffTime: '08:00',
    families: ['wheelocks'],
    status: 'booked',
    notes: 'Includes 2 child seats. Offsite location — shuttle from PMI terminal to the National/Alamo/Enterprise branch.',
  },
];

export function carById(id: string): CarRental | undefined {
  return cars.find((c) => c.id === id);
}
