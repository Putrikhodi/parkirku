// src/app/checkin/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ScanLine, CheckCircle2, AlertTriangle } from 'lucide-react';
import { PARKING_LOCATIONS } from '@/data/mockData';
import { useParkingStore } from '@/store/useParkingStore';
import { VehicleType } from '@/types/parking';
import { normalizePlateNumber } from '@/lib/formatters';
import { VehicleSelector } from '@/components/parking/VehicleSelector';
import { LocationPicker } from '@/components/parking/LocationPicker';
import { useHydrated } from '@/hooks/useHydrated';
export default function CheckInPage() {
  const router = useRouter();
  const savedVehicles = useParkingStore((s) => s.savedVehicles);
  const activeTicket = useParkingStore((s) => s.activeTicket);
  const checkIn = useParkingStore((s) => s.checkIn);

  const hydrated = useHydrated();
  const [locationId, setLocationId] = useState(PARKING_LOCATIONS[0].id);
  const [plate, setPlate] = useState('B 1234 XYZ');
  const [vehicleType, setVehicleType] = useState<VehicleType>('mobil');
  const [scanned, setScanned] = useState(false);

  const selectedLocation =
    PARKING_LOCATIONS.find((loc) => loc.id === locationId) ?? PARKING_LOCATIONS[0];

  const handleSimulateScan = () => {
    setScanned(true);
    if (savedVehicles.length > 0) {
      const first = savedVehicles[0];
      setPlate(first.plateNumber);
      setVehicleType(first.type);
    }
  };

  const handlePlateBlur = () => {
    const normalized = normalizePlateNumber(plate);
    if (normalized) {
      setPlate(normalized);
    }
  };

  const handleStartParking = () => {
    const normalizedPlate = normalizePlateNumber(plate) || 'B 0000 TEST';
    const matchedSaved = savedVehicles.find(
      (v) =>
        normalizePlateNumber(v.plateNumber) === normalizedPlate &&
        v.type === vehicleType
    );

    const vehicle = matchedSaved
      ? { ...matchedSaved, plateNumber: normalizedPlate, type: vehicleType }
      : {
          id: `veh-${Date.now()}`,
          plateNumber: normalizedPlate,
          type: vehicleType,
          label: vehicleType === 'mobil' ? 'Mobil' : 'Motor',
        };

    const ticket = checkIn(vehicle, selectedLocation);
    router.push(`/ticket/${ticket.id}`);
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-slate-900">Check-in Parkir</h1>
        <p className="text-xs text-slate-500">
          Simulasi scan gerbang masuk, pilih kendaraan, dan lokasi gedung
        </p>
      </div>

      {/* Simulasi Kamera / Scan */}
      <div className="rounded-2xl bg-slate-900 text-white p-5 flex flex-col items-center gap-3">
        <div className="w-full h-32 border-2 border-dashed border-emerald-400/70 rounded-xl flex flex-col items-center justify-center gap-1.5">
          {scanned ? (
            <>
              <CheckCircle2 className="w-7 h-7 text-emerald-400" />
              <span className="text-xs font-medium text-emerald-300">
                Plat & QR Terdeteksi
              </span>
            </>
          ) : (
            <>
              <ScanLine className="w-7 h-7 text-emerald-400" />
              <span className="text-xs text-slate-300">
                Simulasi Kamera Gerbang Masuk
              </span>
            </>
          )}
        </div>
        <button
          type="button"
          onClick={handleSimulateScan}
          className="text-xs font-medium bg-white/10 hover:bg-white/20 px-3.5 py-1.5 rounded-lg transition-colors"
        >
          Simulasikan Scan QR / Plat
        </button>
      </div>

      {/* Pilihan Kendaraan */}
      <div onBlur={handlePlateBlur}>
        <VehicleSelector
          savedVehicles={hydrated ? savedVehicles : []}
          vehicleType={vehicleType}
          plateNumber={plate}
          onTypeChange={setVehicleType}
          onPlateChange={setPlate}
        />
      </div>

      {/* Pilihan Lokasi Gedung */}
      <LocationPicker
        locations={PARKING_LOCATIONS}
        selectedId={locationId}
        vehicleType={vehicleType}
        onSelect={setLocationId}
      />

      {hydrated && activeTicket && (
        <div className="flex items-start gap-2 text-xs text-amber-800 bg-amber-50 border border-amber-200 p-3 rounded-xl">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
          <p>
            Memulai check-in baru akan menggantikan tiket aktif{' '}
            <span className="font-mono font-semibold">{activeTicket.id}</span>.
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={handleStartParking}
        className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors"
      >
        Mulai Parkir
      </button>
    </div>
  );
}