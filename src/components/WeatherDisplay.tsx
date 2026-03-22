import { MapPin, CloudSun } from 'lucide-react';
import { Card } from './ui/card';

interface WeatherDisplayProps {
  location: string;
  country: string;
  temperature: number;
  condition: string;
  high: number;
  low: number;
  feelsLike: number;
}

export function WeatherDisplay({
  location,
  country,
  temperature,
  condition,
  high,
  low,
  feelsLike,
}: WeatherDisplayProps) {
  return (
    <Card className="p-8 bg-white/95 backdrop-blur-sm border-0 shadow-xl">
      <div className="flex items-start justify-between">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-gray-600">
            <MapPin className="size-5" />
            <span>{location}, {country}</span>
          </div>
          
          <div className="flex items-start gap-4">
            <div>
              <div className="flex items-start">
                <span className="text-7xl">{temperature}</span>
                <span className="text-3xl mt-2">°C</span>
              </div>
              <p className="text-gray-600 mt-2">{condition}</p>
            </div>
          </div>
          
          <div className="flex gap-6 text-gray-600">
            <div>
              <span className="text-sm">Feels like</span>
              <p className="text-xl">{feelsLike}°</p>
            </div>
            <div>
              <span className="text-sm">High</span>
              <p className="text-xl">{high}°</p>
            </div>
            <div>
              <span className="text-sm">Low</span>
              <p className="text-xl">{low}°</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-center">
          <CloudSun className="size-32 text-yellow-400" strokeWidth={1.5} />
        </div>
      </div>
    </Card>
  );
}
