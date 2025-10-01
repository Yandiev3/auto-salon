import { Car, Fuel, Calendar, MapPin} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Car as CarType } from "../../types/car";

interface CarCardProps {
  car: CarType;
  onCarClick: (carId: number) => void;
}

export function CarCard({ car, onCarClick }: CarCardProps) {
  const formatPrice = (price: number) => {
    if (price >= 1000000) {
      return `${(price / 1000000).toFixed(1)} млн ₽`;
    } else if (price >= 1000) {
      return `${(price / 1000).toFixed(0)} тыс. ₽`;
    }
    return `${price} ₽`;
  };

  const formatMileage = (mileage?: number) => {
    if (!mileage) return "0 км";
    return `${mileage.toLocaleString()} км`;
  };

  return (
    <div 
      className="car-card overflow-hidden cursor-pointer group"
      onClick={() => onCarClick(car.id)}
    >
      <div className="relative">
        <div className="aspect-[4/3] overflow-hidden">
          <ImageWithFallback
            src={car.images[0]}
            alt={car.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>      
      </div>

      <div className="p-4 space-y-3">
        {/* Заголовок и цена */}
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-medium text-lg leading-tight">{car.brand} {car.model}</h3>
            <p className="text-sm text-muted-foreground mt-1">{car.year} год</p>
          </div>
          <div className="text-right">
            <p className="font-semibold text-lg">{formatPrice(car.price)}</p>
            <p className="text-xs text-muted-foreground mt-1">в кредит от 25 000 ₽/мес</p>
          </div>
        </div>

        {/* Характеристики */}
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center space-x-2">
            <Fuel className="h-4 w-4 text-muted-foreground" />
            <span>{car.fuel}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Car className="h-4 w-4 text-muted-foreground" />
            <span>{car.transmission}</span>
          </div>
          {!car.isNew && (
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>{formatMileage(car.mileage)}</span>
            </div>
          )}
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>{car.location}</span>
          </div>
        </div>

        {/* Двигатель и мощность */}
        <div className="flex justify-between items-center text-sm border-t border-border pt-3">
          <span className="text-muted-foreground">{car.engine}</span>
          <span className="font-medium">{car.power} л.с.</span>
        </div>
      </div>
    </div>
  );
}
