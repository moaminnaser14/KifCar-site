import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  Eye, 
  Fuel, 
  Settings, 
  Calendar,
  Euro,
  MessageCircle
} from "lucide-react";

interface CarProps {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  image: string;
  fuel: string;
  transmission: string;
  engine: string;
  isNew?: boolean;
  isFeatured?: boolean;
}

const CarCard = ({ car }: { car: CarProps }) => {
  const handleWhatsAppContact = () => {
    const message = `Bonjour, je suis intéressé(e) par la ${car.brand} ${car.model} ${car.year} au prix de ${car.price.toLocaleString()}€. Pouvez-vous me donner plus d'informations?`;
    const whatsappUrl = `https://wa.me/213555123456?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="bg-card rounded-xl shadow-car hover:shadow-elegant transition-all duration-300 overflow-hidden car-hover group">
      {/* Image Container */}
      <div className="relative">
        <img 
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {car.isNew && (
            <Badge className="bg-kif-green text-white font-semibold">
              Neuf 0 km
            </Badge>
          )}
          {car.isFeatured && (
            <Badge className="bg-automotive-gold text-automotive-steel font-semibold">
              Vedette
            </Badge>
          )}
        </div>

        {/* Action Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
            <Heart className="h-4 w-4" />
          </Button>
          <Link to={`/car/${car.id}`}>
            <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
              <Eye className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Price Badge */}
        <div className="absolute bottom-3 right-3">
          <Badge className="bg-car-red text-white text-lg font-bold px-3 py-1">
            <Euro className="h-4 w-4 mr-1" />
            {car.price.toLocaleString()}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Car Info */}
        <div className="mb-4">
          <h3 className="text-xl font-bold text-foreground mb-1">
            {car.brand} {car.model}
          </h3>
          <p className="text-muted-foreground">
            Année {car.year} • {car.engine}
          </p>
        </div>

        {/* Specifications */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <Fuel className="h-4 w-4" />
            <span>{car.fuel}</span>
          </div>
          <div className="flex items-center gap-1">
            <Settings className="h-4 w-4" />
            <span>{car.transmission}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>{car.year}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link to={`/car/${car.id}`} className="flex-1">
            <Button variant="outline" className="w-full">
              Voir détails
            </Button>
          </Link>
          <Button 
            className="whatsapp-pulse text-white flex-1"
            onClick={handleWhatsAppContact}
          >
            <MessageCircle className="h-4 w-4 mr-2" />
            Réserver
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CarCard;