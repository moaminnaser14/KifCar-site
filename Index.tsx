import Hero from "@/components/Hero";
import CarCard from "@/components/CarCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Users, Truck, Shield } from "lucide-react";
import cheryTiggo8Pro from "@/assets/chery-tiggo-8-pro.jpg";
import geelyCoolray from "@/assets/geely-coolray.jpg";
import bydSongPlus from "@/assets/byd-song-plus.jpg";

// Mock featured cars data
const featuredCars = [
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
  }
];

const Index = () => {
  const stats = [
    { icon: Star, number: "500+", text: "Clients satisfaits" },
    { icon: Users, number: "50+", text: "Modèles disponibles" },
    { icon: Truck, number: "100%", text: "Livraison garantie" },
    { icon: Shield, number: "5 ans", text: "Garantie constructeur" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />
      
      {/* Featured Cars Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="bg-kif-green text-white mb-4">Véhicules Vedettes</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Nos coups de cœur
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Découvrez notre sélection de véhicules chinois les plus populaires
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredCars.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>

          <div className="text-center">
            <Link to="/catalogue">
              <Button size="lg" variant="outline" className="group">
                Voir tout le catalogue
                <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-kif-green/10 to-car-red/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-elegant transition-all car-hover">
                <stat.icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                <div className="text-3xl font-bold mb-2 text-primary">
                  {stat.number}
                </div>
                <p className="text-muted-foreground font-medium">
                  {stat.text}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="bg-car-red text-white mb-4">Pourquoi KifCar</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Votre partenaire automobile de confiance
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-kif-green rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">Voitures neuves 0 km</h3>
                  <p className="text-muted-foreground">
                    Tous nos véhicules sont neufs, directement importés de Chine
                    avec toutes les garanties constructeur.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-car-red rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">Prix compétitifs</h3>
                  <p className="text-muted-foreground">
                    Import direct sans intermédiaire pour vous offrir 
                    les meilleurs prix du marché algérien.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-automotive-gold rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-automotive-steel font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">Livraison sécurisée</h3>
                  <p className="text-muted-foreground">
                    Nous nous occupons de tout : transport maritime, 
                    dédouanement et livraison jusqu'à votre domicile.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-premium rounded-xl p-8 shadow-car text-center">
                <div className="text-6xl mb-6">🚗</div>
                <h3 className="text-2xl font-bold mb-4">
                  كيف موطورك كيفك
                </h3>
                <p className="text-lg text-muted-foreground mb-6">
                  Ta voiture, ton kif
                </p>
                <Button 
                  size="lg"
                  className="whatsapp-pulse text-white"
                  onClick={() => window.open("https://wa.me/213555123456", "_blank")}
                >
                  Découvrir maintenant
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Prêt à trouver votre prochaine voiture ?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Contactez-nous dès maintenant pour une consultation personnalisée
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/catalogue">
              <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                Voir le catalogue
              </Button>
            </Link>
            <Button 
              size="lg"
              className="whatsapp-pulse bg-green-500 hover:bg-green-600 text-white"
              onClick={() => window.open("https://wa.me/213555123456", "_blank")}
            >
              Réserver via WhatsApp
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
