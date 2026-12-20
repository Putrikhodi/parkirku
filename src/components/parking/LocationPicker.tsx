'use client';

import { MapPin, CheckCircle2 } from 'lucide-react';
import { ParkingLocation, VehicleType } from '@/types/parking';
import { formatRupiah } from '@/lib/formatters';

interface LocationPickerProps {
  locations: ParkingLocation[];
  selectedId: string;
  vehicleType: VehicleType;
  onSelect: (locationId: string) => void;
}

export function LocationPicker({
  locations,
  selectedId,
  vehicleType,
  onSelect,
}: LocationPickerProps) {
  return (
    <div className="space-y-2.5">
      <p className="text-xs font-semibold text-slate-600">Pilih Lokasi Gedung Parkir</p>

      {locations.map((loc) => {
        const rule = loc.rates[vehicleType];
        const isSelected = loc.id === selectedId;

        return (
          <button
            key={loc.id}
            type="button"
            onClick={() => onSelect(loc.id)}
            className={`w-full text-left p-4 rounded-2xl border bg-white transition-all ${
              isSelected
                ? 'border-blue-600 ring-2 ring-blue-100'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-0.5">
                <p className="font-semibold text-sm text-slate-900">{loc.name}</p>
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                  {loc.address}
                </p>
              </div>
              {isSelected && (
                <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
              )}
            </div>

            <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex flex-wrap gap-x-3 gap-y-1 text-xs text-blue-700 font-medium">
              <span>Jam 1: {formatRupiah(rule.firstHour)}</span>
              <span>• Berikutnya: {formatRupiah(rule.nextHour)}</span>
              <span>• Maks: {formatRupiah(rule.max)}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}