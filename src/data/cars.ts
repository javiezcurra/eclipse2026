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
];

export function carById(id: string): CarRental | undefined {
  return cars.find((c) => c.id === id);
}
