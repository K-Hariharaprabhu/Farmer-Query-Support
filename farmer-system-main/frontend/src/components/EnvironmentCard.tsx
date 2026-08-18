import { CloudRain, Droplets, Gauge, Thermometer, Wind } from "lucide-react";

type EnvironmentCardProps = {
  temperature?: number;
  humidity?: number;
  rainfall?: number;
  condition?: string;
  aqi?: number;
  aqiCategory?: string;
};

export function EnvironmentCard({
  temperature = 31,
  humidity = 78,
  rainfall = 2,
  condition = "Cloudy",
  aqi = 72,
  aqiCategory = "Moderate",
}: EnvironmentCardProps) {
  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-slate-900">Current Conditions</h3>

          <p className="mt-1 text-xs text-slate-500">Environmental context</p>
        </div>

        <CloudRain size={20} className="text-green-600" />
      </div>

      <div className="mt-5 space-y-4">
        <EnvironmentRow
          icon={Thermometer}
          label="Temperature"
          value={`${temperature}°C`}
        />

        <EnvironmentRow
          icon={Droplets}
          label="Humidity"
          value={`${humidity}%`}
        />

        <EnvironmentRow
          icon={CloudRain}
          label="Rainfall"
          value={`${rainfall} mm`}
        />

        <EnvironmentRow icon={Wind} label="Condition" value={condition} />

        <div className="border-t border-slate-100 pt-4">
          <EnvironmentRow
            icon={Gauge}
            label="Air Quality"
            value={`${aqi} • ${aqiCategory}`}
          />
        </div>
      </div>
    </aside>
  );
}

type EnvironmentRowProps = {
  icon: React.ElementType;
  label: string;
  value: string;
};

function EnvironmentRow({ icon: Icon, label, value }: EnvironmentRowProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-50 text-slate-500">
        <Icon size={17} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs text-slate-500">{label}</p>

        <p className="mt-0.5 truncate text-sm font-medium text-slate-900">
          {value}
        </p>
      </div>
    </div>
  );
}
