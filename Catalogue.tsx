import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import CarCard from "@/components/CarCard";
import { Search, Filter, Grid3X3, List, SlidersHorizontal } from "lucide-react";
import cheryTiggo8Pro from "@/assets/chery-tiggo-8-pro.jpg";
import geelyCoolray from "@/assets/geely-coolray.jpg";
import bydSongPlus from "@/assets/byd-song-plus.jpg";

// Mock data for cars
const mockCars = [
  {
    id: "1",
    brand: "Chery",
    model: "Tiggo 8 Pro",
    year: 2024,
    price: 28500,
    image: cheryTiggo8Pro,
    fuel: "Essence",
    transmission: "Automatique",
    engine: "1.5L Turbo",
    isNew: true,
    isFeatured: true
  },
  {
    id: "2",
    brand: "Geely",
    model: "Coolray",
    year: 2024,
    price: 22000,
    image: geelyCoolray,
    fuel: "Essence",
    transmission: "Manuelle",
    engine: "1.5L",
    isNew: true,
    isFeatured: false
  },
  {
    id: "3",
    brand: "BYD",
    model: "Song Plus",
    year: 2024,
    price: 35000,
    image: bydSongPlus,
    fuel: "Hybride",
    transmission: "Automatique",
    engine: "1.5L Hybride",
    isNew: true,
    isFeatured: true
  },
  {
    id: "4",
    brand: "Great Wall",
    model: "Haval H6",
    year: 2024,
    price: 26000,
    image: cheryTiggo8Pro,
    fuel: "Essence",
    transmission: "Automatique",
    engine: "1.5L Turbo",
    isNew: true,
    isFeatured: false
  },
  {
    id: "5",
    brand: "Chery",
    model: "Arrizo 6 Pro",
    year: 2024,
    price: 18500,
    image: geelyCoolray,
    fuel: "Essence",
    transmission: "Manuelle",
    engine: "1.5L",
    isNew: true,
    isFeatured: false
  },
  {
    id: "6",
    brand: "Geely",
    model: "Emgrand GL",
    year: 2024,
    price: 20000,
    image: bydSongPlus,
    fuel: "Essence",
    transmission: "Automatique",
    engine: "1.4L Turbo",
    isNew: true,
    isFeatured: false
  }
];

const Catalogue = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    brand: "",
    priceRange: "",
    year: "",
    transmission: "",
    fuel: ""
  });
  const [sortBy, setSortBy] = useState("featured");

  // Filter and sort cars
  const filteredCars = useMemo(() => {
    let cars = mockCars.filter(car => {
      const matchesSearch = 
        car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.model.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesBrand = !filters.brand || car.brand === filters.brand;
      const matchesTransmission = !filters.transmission || car.transmission === filters.transmission;
      const matchesFuel = !filters.fuel || car.fuel === filters.fuel;
      const matchesYear = !filters.year || car.year.toString() === filters.year;
      
      let matchesPrice = true;
      if (filters.priceRange) {
        const [min, max] = filters.priceRange.split("-").map(Number);
        matchesPrice = car.price >= min && (max ? car.price <= max : true);
      }

      return matchesSearch && matchesBrand && matchesTransmission && matchesFuel && matchesYear && matchesPrice;
    });

    // Sort cars
    switch (sortBy) {
      case "price-asc":
        cars.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        cars.sort((a, b) => b.price - a.price);
        break;
      case "year":
        cars.sort((a, b) => b.year - a.year);
        break;
      case "brand":
        cars.sort((a, b) => a.brand.localeCompare(b.brand));
        break;
      default: // featured
        cars.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    return cars;
  }, [searchTerm, filters, sortBy]);

  const clearFilters = () => {
    setFilters({
      brand: "",
      priceRange: "",
      year: "",
      transmission: "",
      fuel: ""
    });
    setSearchTerm("");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-hero text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Catalogue des Voitures</h1>
          <p className="text-xl text-white/90">
            Découvrez notre sélection de voitures chinoises neuves 0 km
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-card rounded-xl p-6 mb-8 shadow-elegant">
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher par marque ou modèle..."
              className="pl-10 text-lg h-12"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <Select onValueChange={(value) => setFilters({...filters, brand: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Marque" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Chery">Chery</SelectItem>
                <SelectItem value="Geely">Geely</SelectItem>
                <SelectItem value="BYD">BYD</SelectItem>
                <SelectItem value="Great Wall">Great Wall</SelectItem>
              </SelectContent>
            </Select>

            <Select onValueChange={(value) => setFilters({...filters, priceRange: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Prix (€)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0-20000">0 - 20 000 €</SelectItem>
                <SelectItem value="20000-30000">20 000 - 30 000 €</SelectItem>
                <SelectItem value="30000-40000">30 000 - 40 000 €</SelectItem>
                <SelectItem value="40000">40 000 € +</SelectItem>
              </SelectContent>
            </Select>

            <Select onValueChange={(value) => setFilters({...filters, transmission: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Transmission" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Manuelle">Manuelle</SelectItem>
                <SelectItem value="Automatique">Automatique</SelectItem>
              </SelectContent>
            </Select>

            <Select onValueChange={(value) => setFilters({...filters, fuel: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Carburant" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Essence">Essence</SelectItem>
                <SelectItem value="Hybride">Hybride</SelectItem>
                <SelectItem value="Électrique">Électrique</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" onClick={clearFilters} className="w-full">
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Réinitialiser
            </Button>
          </div>
        </div>

        {/* Results Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold">
              {filteredCars.length} voiture{filteredCars.length !== 1 ? "s" : ""} trouvée{filteredCars.length !== 1 ? "s" : ""}
            </h2>
            <Badge variant="secondary" className="text-sm">
              Toutes neuves 0 km
            </Badge>
          </div>

          <div className="flex items-center gap-4">
            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Mises en avant</SelectItem>
                <SelectItem value="price-asc">Prix croissant</SelectItem>
                <SelectItem value="price-desc">Prix décroissant</SelectItem>
                <SelectItem value="year">Plus récentes</SelectItem>
                <SelectItem value="brand">Par marque</SelectItem>
              </SelectContent>
            </Select>

            {/* View Mode */}
            <div className="flex rounded-lg border p-1">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="p-2"
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="p-2"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Cars Grid */}
        {filteredCars.length > 0 ? (
          <div className={`grid gap-6 ${
            viewMode === "grid" 
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
              : "grid-cols-1"
          }`}>
            {filteredCars.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🚗</div>
            <h3 className="text-2xl font-bold mb-2">Aucune voiture trouvée</h3>
            <p className="text-muted-foreground mb-6">
              Essayez de modifier vos critères de recherche
            </p>
            <Button onClick={clearFilters}>
              Réinitialiser les filtres
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalogue;