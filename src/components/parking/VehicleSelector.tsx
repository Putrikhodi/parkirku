'use client';

import { Car, Bike } from 'lucide-react';
import { Vehicle, VehicleType } from '@/types/parking';

interface VehicleSelectorProps {
  savedVehicles: Vehicle[];
  vehicleType: VehicleType;
  plateNumber: string;
  onTypeChange: (type: VehicleType) => void;
  onPlateChange: (plate: string) => void;
}

export function VehicleSelector({
  savedVehicles,
  vehicleType,
  plateNumber,
  onTypeChange,
  onPlateChange,
}: VehicleSelectorProps) {
  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-200 space-y-3.5">
      <div>
        <label className="block text-xs font-semibold text-slate-600 mb-2">
          Jenis Kendaraan
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onTypeChange('mobil')}
            className={`py-2.5 px-3 rounded-xl text-sm font-medium border flex items-center justify-center gap-2 transition-colors ${
              vehicleType === 'mobil'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-slate-50 text-slate-700 border-slate-200'
            }`}
          >
            <Car className="w-4 h-4" /> Mobil
          </button>
          <button
            type="button"
            onClick={() => onTypeChange('motor')}
            className={`py-2.5 px-3 rounded-xl text-sm font-medium border flex items-center justify-center gap-2 transition-colors ${
              vehicleType === 'motor'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-slate-50 text-slate-700 border-slate-200'
            }`}
          >
            <Bike className="w-4 h-4" /> Motor
          </button>
        </div>
      </div>

      {savedVehicles.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-slate-600 mb-1.5">
            Kendaraan Tersimpan
          </p>
          <div className="flex flex-wrap gap-2">
            {savedVehicles.map((veh) => {
              const active =
                plateNumber.trim().toUpperCase() === veh.plateNumber.toUpperCase();
              return (
                <button
                  key={veh.id}
                  type="button"
                  onClick={() => {
                    onTypeChange(veh.type);
                    onPlateChange(veh.plateNumber);
                  }}
                  className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors ${
                    active
                      ? 'bg-blue-50 text-blue-700 border-blue-300'
                      : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                >
                  {veh.plateNumber} ({veh.type})
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div>
        <label
          htmlFor="plate-input"
          className="block text-xs font-semibold text-slate-600 mb-1.5"
        >
          Nomor Plat
        </label>
        <input
          id="plate-input"
          value={plateNumber}
          onChange={(e) => onPlateChange(e.target.value)}
          placeholder="Contoh: B 1234 XYZ"
          className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm uppercase font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
}