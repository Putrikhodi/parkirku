// src/store/useParkingStore.ts
'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { INITIAL_HISTORY, INITIAL_VEHICLES } from '@/data/mockData';
import { normalizePlateNumber } from '@/lib/formatters';
import {
  ParkingLocation,
  ParkingTicket,
  PaymentMethod,
  Vehicle,
} from '@/types/parking';

interface ParkingState {
  walletBalance: number;
  savedVehicles: Vehicle[];
  activeTicket: ParkingTicket | null;
  history: ParkingTicket[];
  checkIn: (vehicle: Vehicle, location: ParkingLocation) => ParkingTicket;
  payTicket: (method: PaymentMethod, amount: number) => { ok: boolean; message?: string };
  expireTicket: () => void;
  completeExit: () => void;
  topUpWallet: (amount: number) => void;
  clearHistory: () => void;
  restoreInitialHistory: () => void;
}

const MAX_SAVED_VEHICLES = 8;

export const useParkingStore = create<ParkingState>()(
  persist(
    (set, get) => ({
      walletBalance: 100000,
      savedVehicles: INITIAL_VEHICLES,
      activeTicket: null,
      history: INITIAL_HISTORY,

      checkIn: (vehicle, location) => {
        const normalizedPlate =
          normalizePlateNumber(vehicle.plateNumber) || 'B 0000 TEST';

        const cleanVehicle: Vehicle = {
          ...vehicle,
          plateNumber: normalizedPlate,
          label:
            vehicle.label ||
            (vehicle.type === 'mobil' ? 'Mobil' : 'Motor'),
        };

        const { savedVehicles } = get();
        const deduped = savedVehicles.filter(
          (item) =>
            !(
              normalizePlateNumber(item.plateNumber) === normalizedPlate &&
              item.type === cleanVehicle.type
            )
        );
        const nextSavedVehicles = [cleanVehicle, ...deduped].slice(
          0,
          MAX_SAVED_VEHICLES
        );

        const id = `TKT-${Date.now().toString().slice(-6)}`;
        const ticket: ParkingTicket = {
          id,
          vehicle: cleanVehicle,
          location,
          checkInTime: new Date().toISOString(),
          amount: location.rates[cleanVehicle.type].firstHour,
          status: 'pending',
        };

        set({
          savedVehicles: nextSavedVehicles,
          activeTicket: ticket,
        });

        return ticket;
      },

      payTicket: (method, amount) => {
        const { activeTicket, walletBalance } = get();
        if (!activeTicket) {
          return { ok: false, message: 'Tidak ada tiket aktif.' };
        }

        if (method === 'saldo' && walletBalance < amount) {
          return { ok: false, message: 'Saldo parkir tidak mencukupi.' };
        }

        const now = Date.now();
        const updatedTicket: ParkingTicket = {
          ...activeTicket,
          amount,
          paymentMethod: method,
          status: 'paid',
          paidAt: new Date(now).toISOString(),
          exitDeadline: new Date(now + 15 * 60 * 1000).toISOString(),
          exitCode: `EXIT-${activeTicket.id}-${now.toString().slice(-4)}`,
        };

        set({
          walletBalance: method === 'saldo' ? walletBalance - amount : walletBalance,
          activeTicket: updatedTicket,
        });

        return { ok: true };
      },

      expireTicket: () => {
        const { activeTicket, history } = get();
        if (!activeTicket) return;
        const expired: ParkingTicket = { ...activeTicket, status: 'expired' };
        set({
          activeTicket: null,
          history: [expired, ...history],
        });
      },

      completeExit: () => {
        const { activeTicket, history } = get();
        if (!activeTicket) return;
        set({
          activeTicket: null,
          history: [activeTicket, ...history],
        });
      },

      topUpWallet: (amount) =>
        set((state) => ({ walletBalance: state.walletBalance + amount })),

      clearHistory: () => set({ history: [] }),

      restoreInitialHistory: () => set({ history: INITIAL_HISTORY }),
    }),
    { name: 'parkirku-storage' }
  )
);