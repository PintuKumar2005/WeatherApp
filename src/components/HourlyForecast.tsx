import { Cloud, CloudSun, Sun, CloudMoon } from 'lucide-react';
import { Card } from './ui/card';
import { ScrollArea } from './ui/scroll-area';

interface HourlyData {
  time: string;
  temp: number;
  icon: string;
}

interface HourlyForecastProps {
  hourly: HourlyData[];
}

const iconMap: Record<string, React.ComponentType<any>> = {
  cloud: Cloud,
  'cloud-sun': CloudSun,
  sun: Sun,
  'cloud-moon': CloudMoon,
};

export function HourlyForecast({ hourly }: HourlyForecastProps) {
  return (
    <Card className="p-6 bg-white/95 backdrop-blur-sm border-0 shadow-xl">
      <h3 className="mb-4">Hourly Forecast</h3>
      
      <ScrollArea className="w-full">
        <div className="flex gap-6 pb-2">
          {hourly.map((hour, index) => {
            const Icon = iconMap[hour.icon] || Cloud;
            return (
              <div
                key={index}
                className="flex flex-col items-center gap-3 min-w-[80px]"
              >
                <span className="text-sm text-gray-600">{hour.time}</span>
                <Icon className="size-8 text-yellow-400" />
                <span>{hour.temp}°</span>
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </Card>
  );
}
