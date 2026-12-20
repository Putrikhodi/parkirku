// src/lib/pricing.ts
import { ParkingLocation, VehicleType } from '@/types/parking';

export function calculateParkingFee(
  checkInTime: string,
  location: ParkingLocation,
  vehicleType: VehicleType,
  nowMs: number = Date.now()
): { hours: number; amount: number } {
  const startMs = new Date(checkInTime).getTime();
  const elapsedMinutes = Math.max(1, (nowMs - startMs) / 60000);
  const hours = Math.max(1, Math.ceil(elapsedMinutes / 60));

  const rule = location.rates[vehicleType];
  const rawTotal = rule.firstHour + Math.max(0, hours - 1) * rule.nextHour;
  const amount = Math.min(rawTotal, rule.max);

  return { hours, amount };
}