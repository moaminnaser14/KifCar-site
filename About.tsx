import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Target, 
  Shield, 
  Truck, 
  Users, 
  Award, 
  Clock,
  CheckCircle,
  ArrowRight
} from "lucide-react";

const About = () => {
  const steps = [
    {
      step: "1",
      title: "Vous choisissez",
      description: "Parcourez notre catalogue et sélectionnez votre véhicule idéal",
      icon: Target
    },
    {
      step: "2", 
      title: "Nous commandons",
      description: "KifCar passe commande directement chez nos fournisseurs chinois de confiance",
      icon: Clock
    },
    {
      step: "3",
      title: "Livraison directe",
      description: "Votre véhicule neuf 0 km est livré directement en Algérie avec garantie",
      icon: Truck
    }
  ];

  const values = [
    {
      icon: Shield,
      title: "Garantie totale",
      description: "Tous nos véhicules bénéficient de la garantie constructeur complète"
    },
    {
      icon: Award,
      title: "Qualité chinoise",
      description: "Partenaires avec les meilleurs constructeurs automobiles chinois"
    },
    {
      icon: Users,
      title: "Service client",
      description: "Accompagnement personnalisé de la réservation à la livraison"
    },
    {
      icon: Truck,
      title: "Livraison sécurisée",
      description: "Transport maritime sécurisé et formalités douanières incluses"
    }
  ];

  const advantages = [
    "Voitures neuves 0 km garanties",
    "Prix compétitifs sans intermédiaire",
    "Large gamme de véhicules chinois",
    "Livraison directe en Algérie",
    "Garantie constructeur internationale",
    "Support technique après-vente",
    "Financement possible",
    "Pièces de rechange disponibles"
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            À propos de KifCar
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Notre mission : Rendre la voiture neuve accessible à tous en Algérie
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Mission Section */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-kif-green text-white mb-4">Notre Mission</Badge>
              <h2 className="text-3xl font-bold mb-6">
                كيف موطورك كيفك
                <br />
                <span className="text-car-red">Ta voiture, ton kif</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                KifCar révolutionne l'achat de voitures neuves en Algérie en proposant 
                des véhicules chinois de qualité, directement importés sans intermédiaire. 
                Notre objectif est de démocratiser l'accès aux voitures neuves tout en 
                garantissant la meilleure qualité au meilleur prix.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-kif-green hover:bg-kif-green-dark text-white">
                  Voir le catalogue
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => window.open("https://wa.me/213555123456", "_blank")}
                >
                  Nous contacter
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-premium rounded-xl p-8 shadow-car">
                <div className="text-center">
                  <div className="text-6xl mb-4">🚗</div>
                  <h3 className="text-2xl font-bold mb-4">Votre partenaire automobile</h3>
                  <p className="text-muted-foreground">
                    Depuis notre création, nous avons livré plus de 500 véhicules 
                    neufs à nos clients satisfaits partout en Algérie.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <Badge className="bg-car-red text-white mb-4">Notre Processus</Badge>
            <h2 className="text-3xl font-bold mb-4">Comment ça marche ?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Un processus simple et transparent pour votre tranquillité d'esprit
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <Card key={index} className="p-6 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-hero"></div>
                
                <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                
                <step.icon className="h-8 w-8 mx-auto mb-4 text-primary" />
                
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
                
                {index < steps.length - 1 && (
                  <ArrowRight className="hidden md:block absolute -right-4 top-1/2 transform -translate-y-1/2 h-6 w-6 text-muted-foreground" />
                )}
              </Card>
            ))}
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <Badge className="bg-automotive-gold text-automotive-steel mb-4">Nos Valeurs</Badge>
            <h2 className="text-3xl font-bold mb-4">Pourquoi choisir KifCar ?</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-elegant transition-all car-hover">
                <value.icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                <h3 className="text-lg font-bold mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Advantages Section */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-kif-green/10 to-car-red/10 rounded-xl p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">
                  Les avantages KifCar
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {advantages.map((advantage, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-kif-green flex-shrink-0" />
                      <span className="text-sm font-medium">{advantage}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-center">
                <div className="bg-white rounded-xl p-6 shadow-elegant">
                  <h3 className="text-2xl font-bold mb-4">
                    Prêt à commencer ?
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Contactez-nous dès aujourd'hui pour découvrir 
                    notre sélection de véhicules chinois
                  </p>
                  <Button 
                    size="lg" 
                    className="whatsapp-pulse text-white w-full"
                    onClick={() => window.open("https://wa.me/213555123456", "_blank")}
                  >
                    Réserver via WhatsApp
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;