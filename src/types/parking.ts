export type VehicleType = 'motor' | 'mobil';
export type PaymentMethod = 'qris' | 'ewallet' | 'saldo';
export type PaymentStatus = 'pending' | 'paid' | 'expired';

export interface RateRule {
  firstHour: number;
  nextHour: number;
  max: number;
}

export interface ParkingLocation {
  id: string;
  name: string;
  address: string;
  rates: Record<VehicleType, RateRule>;
}

export interface Vehicle {
  id: string;
  plateNumber: string;
  type: VehicleType;
  label: string;
}

export interface ParkingTicket {
  id: string;
  vehicle: Vehicle;
  location: ParkingLocation;
  checkInTime: string; // ISO string
  paidAt?: string;
  exitDeadline?: string; // paidAt + 15 menit
  amount: number;
  status: PaymentStatus;
  paymentMethod?: PaymentMethod;
  exitCode?: string;
}