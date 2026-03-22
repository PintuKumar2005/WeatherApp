import { Droplets, Wind, Gauge, Eye, Sun } from 'lucide-react';
import { Card } from './ui/card';

interface WeatherDetailsProps {
  humidity: number;
  windSpeed: number;
  pressure: number;
  visibility: number;
  uvIndex: number;
}

export function WeatherDetails({
  humidity,
  windSpeed,
  pressure,
  visibility,
  uvIndex,
}: WeatherDetailsProps) {
  const details = [
    {
      icon: Droplets,
      label: 'Humidity',
      value: `${humidity}%`,
    },
    {
      icon: Wind,
      label: 'Wind Speed',
      value: `${windSpeed} km/h`,
    },
    {
      icon: Gauge,
      label: 'Pressure',
      value: `${pressure} mb`,
    },
    {
      icon: Eye,
      label: 'Visibility',
      value: `${visibility} km`,
    },
    {
      icon: Sun,
      label: 'UV Index',
      value: uvIndex.toString(),
    },
  ];

  return (
    <Card className="p-6 bg-white/95 backdrop-blur-sm border-0 shadow-xl h-fit">
      <h3 className="mb-6">Weather Details</h3>
      
      <div className="space-y-6">
        {details.map((detail, index) => {
          const Icon = detail.icon;
          return (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <Icon className="size-5 text-blue-500" />
                </div>
                <span className="text-gray-600">{detail.label}</span>
              </div>
              <span>{detail.value}</span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
