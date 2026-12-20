import { ParkingLocation, ParkingTicket, Vehicle } from '@/types/parking';

export const PARKING_LOCATIONS: ParkingLocation[] = [
  {
    id: 'loc-grand-sentral',
    name: 'Mall Grand Sentral',
    address: 'Jl. Kemang Raya No. 45',
    rates: {
      mobil: { firstHour: 5000, nextHour: 3000, max: 25000 },
      motor: { firstHour: 2000, nextHour: 1500, max: 10000 },
    },
  },
  {
    id: 'loc-sudirman-tower',
    name: 'Gedung Perkantoran Sudirman',
    address: 'Jl. Jend. Sudirman Kav. 28',
    rates: {
      mobil: { firstHour: 6000, nextHour: 4000, max: 35000 },
      motor: { firstHour: 3000, nextHour: 2000, max: 15000 },
    },
  },
  {
    id: 'loc-stasiun-utama',
    name: 'Stasiun Utama Park & Ride',
    address: 'Jl. Stasiun Barat No. 12',
    rates: {
      mobil: { firstHour: 5000, nextHour: 3000, max: 25000 },
      motor: { firstHour: 2000, nextHour: 1000, max: 8000 },
    },
  },
];

export const INITIAL_VEHICLES: Vehicle[] = [
  { id: 'veh-1', plateNumber: 'B 1234 XYZ', type: 'mobil', label: 'City Car' },
  { id: 'veh-2', plateNumber: 'F 5678 ABC', type: 'motor', label: 'Skutik Harian' },
];

export const INITIAL_HISTORY: ParkingTicket[] = [
  {
    id: 'TKT-9011',
    vehicle: INITIAL_VEHICLES[0],
    location: PARKING_LOCATIONS[0],
    checkInTime: '2026-12-19T09:00:00.000Z',
    paidAt: '2026-12-19T11:15:00.000Z',
    amount: 11000,
    status: 'paid',
    paymentMethod: 'saldo',
    exitCode: 'EXIT-TKT-9011',
  },
  {
    id: 'TKT-9008',
    vehicle: INITIAL_VEHICLES[1],
    location: PARKING_LOCATIONS[2],
    checkInTime: '2026-12-18T14:00:00.000Z',
    amount: 3000,
    status: 'expired',
    paymentMethod: 'qris',
  },
];