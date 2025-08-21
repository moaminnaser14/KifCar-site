import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Star, Shield, Award, Truck } from "lucide-react";

const Hero = () => {
  const [searchFilters, setSearchFilters] = useState({
    brand: "",
    model: "",
    priceRange: "",
    year: "",
    transmission: "",
    fuel: ""
  });

  const handleSearch = () => {
    // TODO: Implement search logic
    console.log("Search filters:", searchFilters);
  };

  const features = [
    { icon: Star, text: "Voitures neuves 0 km" },
    { icon: Shield, text: "Garantie constructeur" },
    { icon: Award, text: "Prix compétitifs" },
    { icon: Truck, text: "Livraison directe" }
  ];

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-gradient-hero text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 border-2 border-white/20 rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 border border-white/10 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-64 h-64 border border-white/5 rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Headlines */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-in">
            <span className="text-gradient bg-gradient-to-r from-white to-automotive-gold bg-clip-text text-transparent">
              كيف موطورك كيفك
            </span>
            <br />
            <span className="text-2xl md:text-4xl font-medium">
              Ta voiture, ton kif
            </span>
          </h1>

          <p className="text-xl md:text-2xl mb-8 text-white/90 animate-slide-in" style={{ animationDelay: "0.2s" }}>
            Voitures chinoises neuves 0 km • Livraison directe en Algérie
          </p>

          {/* Features */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 animate-slide-in" style={{ animationDelay: "0.4s" }}>
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col items-center space-y-2">
                <feature.icon className="h-8 w-8 text-automotive-gold" />
                <span className="text-sm font-medium text-center">{feature.text}</span>
              </div>
            ))}
          </div>

          {/* Search Section */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 mb-8 animate-slide-in" style={{ animationDelay: "0.6s" }}>
            <h3 className="text-2xl font-bold mb-6 text-center">
              Trouvez votre voiture idéale
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
              <Select onValueChange={(value) => setSearchFilters({...searchFilters, brand: value})}>
                <SelectTrigger className="bg-white text-gray-900">
                  <SelectValue placeholder="Marque" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="chery">Chery</SelectItem>
                  <SelectItem value="geely">Geely</SelectItem>
                  <SelectItem value="byd">BYD</SelectItem>
                  <SelectItem value="great-wall">Great Wall</SelectItem>
                  <SelectItem value="haval">Haval</SelectItem>
                </SelectContent>
              </Select>

              <Input
                placeholder="Modèle"
                className="bg-white text-gray-900 placeholder:text-gray-500"
                onChange={(e) => setSearchFilters({...searchFilters, model: e.target.value})}
              />

              <Select onValueChange={(value) => setSearchFilters({...searchFilters, priceRange: value})}>
                <SelectTrigger className="bg-white text-gray-900">
                  <SelectValue placeholder="Prix (€)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-15000">0 - 15 000 €</SelectItem>
                  <SelectItem value="15000-25000">15 000 - 25 000 €</SelectItem>
                  <SelectItem value="25000-35000">25 000 - 35 000 €</SelectItem>
                  <SelectItem value="35000+">35 000 € +</SelectItem>
                </SelectContent>
              </Select>

              <Select onValueChange={(value) => setSearchFilters({...searchFilters, year: value})}>
                <SelectTrigger className="bg-white text-gray-900">
                  <SelectValue placeholder="Année" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024">2024</SelectItem>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="2022">2022</SelectItem>
                </SelectContent>
              </Select>

              <Select onValueChange={(value) => setSearchFilters({...searchFilters, transmission: value})}>
                <SelectTrigger className="bg-white text-gray-900">
                  <SelectValue placeholder="Transmission" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="manual">Manuelle</SelectItem>
                  <SelectItem value="automatic">Automatique</SelectItem>
                </SelectContent>
              </Select>

              <Select onValueChange={(value) => setSearchFilters({...searchFilters, fuel: value})}>
                <SelectTrigger className="bg-white text-gray-900">
                  <SelectValue placeholder="Carburant" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gasoline">Essence</SelectItem>
                  <SelectItem value="hybrid">Hybride</SelectItem>
                  <SelectItem value="electric">Électrique</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button 
              size="lg" 
              className="w-full md:w-auto bg-automotive-gold hover:bg-automotive-gold/90 text-automotive-steel font-semibold px-8"
              onClick={handleSearch}
            >
              <Search className="h-5 w-5 mr-2" />
              Rechercher
            </Button>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-in" style={{ animationDelay: "0.8s" }}>
            <Button 
              size="lg" 
              variant="secondary"
              className="bg-white/20 hover:bg-white/30 text-white border-white/30"
            >
              Voir le catalogue
            </Button>
            <Button 
              size="lg"
              className="whatsapp-pulse text-white"
              onClick={() => window.open("https://wa.me/213555123456", "_blank")}
            >
              Réserver via WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;