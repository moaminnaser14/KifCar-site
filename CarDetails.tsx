import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowLeft,
  Heart,
  Share2,
  MessageCircle,
  Euro,
  Fuel,
  Settings,
  Calendar,
  Gauge,
  Shield,
  Award,
  CheckCircle,
  Phone,
  Mail
} from "lucide-react";

// Mock car data - in real app, this would be fetched based on ID
const mockCarData = {
  id: "1",
  brand: "Chery",
  model: "Tiggo 8 Pro",
  year: 2024,
  price: 28500,
  images: [
    "/api/placeholder/600/400",
    "/api/placeholder/600/400", 
    "/api/placeholder/600/400",
    "/api/placeholder/600/400"
  ],
  fuel: "Essence",
  transmission: "Automatique",
  engine: "1.5L Turbo",
  power: "147 CV",
  consumption: "7.2L/100km",
  seats: 7,
  doors: 5,
  warranty: "5 ans / 100 000 km",
  isNew: true,
  isFeatured: true,
  description: "Le Chery Tiggo 8 Pro est un SUV familial spacieux et moderne, parfait pour les familles algériennes. Avec ses 7 places, son moteur turbo efficace et ses équipements de série généreux, il offre un excellent rapport qualité-prix.",
  features: [
    "Climatisation automatique",
    "Écran tactile 12.3 pouces",
    "Caméra de recul",
    "Jantes alliage 18 pouces",
    "Feux LED avant et arrière",
    "Système de navigation GPS",
    "Connectivité Bluetooth",
    "Régulateur de vitesse",
    "Airbags multiples",
    "ABS + ESP",
    "Vitres électriques",
    "Rétroviseurs électriques"
  ],
  specifications: {
    "Moteur": "1.5L Turbo 4 cylindres",
    "Puissance": "147 CV à 5500 tr/min",
    "Couple": "210 Nm à 1750 tr/min",
    "Transmission": "Automatique CVT",
    "Traction": "Avant",
    "Consommation": "7.2L/100km (mixte)",
    "Vitesse maximale": "190 km/h",
    "0-100 km/h": "10.2 secondes",
    "Réservoir": "60 litres",
    "Longueur": "4722 mm",
    "Largeur": "1860 mm", 
    "Hauteur": "1745 mm",
    "Empattement": "2710 mm",
    "Coffre": "519 litres (7 places)"
  }
};

const CarDetails = () => {
  const { id } = useParams();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const car = mockCarData; // In real app, fetch based on ID

  const handleWhatsAppContact = () => {
    const message = `Bonjour, je suis très intéressé(e) par la ${car.brand} ${car.model} ${car.year} (Réf: ${car.id}). Le prix de ${car.price.toLocaleString()}€ m'intéresse. Pouvez-vous me donner plus d'informations sur les conditions de livraison et de paiement?`;
    const whatsappUrl = `https://wa.me/213555123456?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${car.brand} ${car.model} ${car.year}`,
        text: `Découvrez cette ${car.brand} ${car.model} ${car.year} sur KifCar`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link to="/catalogue">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour au catalogue
            </Button>
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative rounded-xl overflow-hidden bg-muted">
              <img 
                src={car.images[selectedImageIndex]}
                alt={`${car.brand} ${car.model}`}
                className="w-full h-96 object-cover"
              />
              
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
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
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <Button 
                  size="sm" 
                  variant="secondary" 
                  className="h-10 w-10 p-0"
                  onClick={() => setIsFavorite(!isFavorite)}
                >
                  <Heart className={`h-4 w-4 ${isFavorite ? 'text-car-red fill-current' : ''}`} />
                </Button>
                <Button 
                  size="sm" 
                  variant="secondary" 
                  className="h-10 w-10 p-0"
                  onClick={handleShare}
                >
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-2">
              {car.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImageIndex === index ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <img 
                    src={image}
                    alt={`${car.brand} ${car.model} ${index + 1}`}
                    className="w-full h-20 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Car Information */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <h1 className="text-3xl font-bold mb-2">
                {car.brand} {car.model}
              </h1>
              <p className="text-lg text-muted-foreground mb-4">
                Année {car.year} • {car.engine} • {car.seats} places
              </p>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center text-2xl font-bold text-car-red">
                  <Euro className="h-6 w-6 mr-1" />
                  {car.price.toLocaleString()}
                </div>
                <Badge variant="outline" className="text-sm">
                  <Shield className="h-3 w-3 mr-1" />
                  {car.warranty}
                </Badge>
              </div>
            </div>

            {/* Quick Specs */}
            <Card className="p-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Fuel className="h-4 w-4 text-muted-foreground" />
                  <span>{car.fuel}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Settings className="h-4 w-4 text-muted-foreground" />
                  <span>{car.transmission}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>{car.year}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Gauge className="h-4 w-4 text-muted-foreground" />
                  <span>{car.power}</span>
                </div>
              </div>
            </Card>

            {/* Contact Actions */}
            <div className="grid grid-cols-2 gap-4">
              <Button 
                size="lg"
                className="whatsapp-pulse text-white"
                onClick={handleWhatsAppContact}
              >
                <MessageCircle className="h-5 w-5 mr-2" />
                Réserver WhatsApp
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => window.location.href = "tel:+213555123456"}
              >
                <Phone className="h-5 w-5 mr-2" />
                Appeler
              </Button>
            </div>

            {/* Description */}
            <Card className="p-6">
              <h3 className="text-lg font-bold mb-3">Description</h3>
              <p className="text-muted-foreground leading-relaxed">
                {car.description}
              </p>
            </Card>
          </div>
        </div>

        {/* Detailed Information Tabs */}
        <div className="mt-12">
          <Tabs defaultValue="specifications" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="specifications">Spécifications</TabsTrigger>
              <TabsTrigger value="features">Équipements</TabsTrigger>
              <TabsTrigger value="contact">Contact</TabsTrigger>
            </TabsList>
            
            <TabsContent value="specifications" className="mt-6">
              <Card className="p-6">
                <h3 className="text-xl font-bold mb-4">Spécifications techniques</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {Object.entries(car.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-muted">
                      <span className="font-medium">{key}</span>
                      <span className="text-muted-foreground">{value}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>
            
            <TabsContent value="features" className="mt-6">
              <Card className="p-6">
                <h3 className="text-xl font-bold mb-4">Équipements de série</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {car.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-kif-green flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>
            
            <TabsContent value="contact" className="mt-6">
              <Card className="p-6">
                <h3 className="text-xl font-bold mb-4">Contactez-nous pour ce véhicule</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Informations rapides</h4>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>• Véhicule neuf 0 km disponible</p>
                      <p>• Garantie constructeur {car.warranty}</p>
                      <p>• Livraison directe en Algérie</p>
                      <p>• Financement possible</p>
                      <p>• Service après-vente inclus</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold">Actions rapides</h4>
                    <div className="space-y-2">
                      <Button 
                        className="w-full whatsapp-pulse text-white"
                        onClick={handleWhatsAppContact}
                      >
                        <MessageCircle className="h-4 w-4 mr-2" />
                        WhatsApp Direct
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => window.location.href = "tel:+213555123456"}
                      >
                        <Phone className="h-4 w-4 mr-2" />
                        +213 555 123 456
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => window.location.href = "mailto:contact@kifcar.dz"}
                      >
                        <Mail className="h-4 w-4 mr-2" />
                        contact@kifcar.dz
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;