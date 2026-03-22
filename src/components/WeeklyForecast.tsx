import { Cloud, CloudSun, Sun, CloudRain } from 'lucide-react';
import { Card } from './ui/card';

interface WeeklyData {
  day: string;
  high: number;
  low: number;
  icon: string;
}

interface WeeklyForecastProps {
  weekly: WeeklyData[];
}

const iconMap: Record<string, React.ComponentType<any>> = {
  cloud: Cloud,
  'cloud-sun': CloudSun,
  sun: Sun,
  'cloud-rain': CloudRain,
};

export function WeeklyForecast({ weekly }: WeeklyForecastProps) {
  return (
    <Card className="p-6 bg-white/95 backdrop-blur-sm border-0 shadow-xl">
      <h3 className="mb-4">7-Day Forecast</h3>
      
      <div className="space-y-3">
        {weekly.map((day, index) => {
          const Icon = iconMap[day.icon] || Cloud;
          return (
            <div
              key={index}
              className="flex items-center justify-between py-3 border-b last:border-b-0"
            >
              <span className="w-28">{day.day}</span>
              
              <div className="flex items-center gap-4 flex-1 justify-center">
                <Icon className="size-6 text-yellow-400" />
              </div>
              
              <div className="flex gap-6 text-right">
                <span className="w-12">{day.high}°</span>
                <span className="w-12 text-gray-500">{day.low}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
