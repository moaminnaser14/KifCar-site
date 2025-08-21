import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle, 
  Send,
  CheckCircle
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement form submission
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "", 
        phone: "",
        subject: "",
        message: ""
      });
    }, 3000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Téléphone",
      details: ["+213 555 123 456", "+213 770 987 654"],
      action: "tel:+213555123456"
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      details: ["+213 555 123 456"],
      action: "https://wa.me/213555123456"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["contact@kifcar.dz", "info@kifcar.dz"],
      action: "mailto:contact@kifcar.dz"
    },
    {
      icon: MapPin,
      title: "Adresse",
      details: ["123 Avenue de l'Indépendance", "Alger, Algérie"],
      action: "#"
    }
  ];

  const openingHours = [
    { day: "Lundi - Vendredi", hours: "08:00 - 18:00" },
    { day: "Samedi", hours: "08:00 - 14:00" },
    { day: "Dimanche", hours: "Fermé" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Contactez-nous
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Notre équipe est là pour répondre à toutes vos questions
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">Envoyez-nous un message</h2>
              
              {isSubmitted ? (
                <div className="text-center py-12">
                  <CheckCircle className="h-16 w-16 text-kif-green mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2 text-kif-green">Message envoyé !</h3>
                  <p className="text-muted-foreground">
                    Nous vous répondrons dans les plus brefs délais.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Nom complet *</Label>
                      <Input
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="mt-1"
                      />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">Téléphone</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="subject">Sujet *</Label>
                      <Input
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="mt-1"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="mt-1"
                      placeholder="Décrivez votre demande..."
                    />
                  </div>
                  
                  <div className="flex gap-4">
                    <Button type="submit" size="lg" className="flex-1">
                      <Send className="h-4 w-4 mr-2" />
                      Envoyer le message
                    </Button>
                    <Button 
                      type="button"
                      size="lg" 
                      className="whatsapp-pulse text-white"
                      onClick={() => window.open("https://wa.me/213555123456", "_blank")}
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      WhatsApp
                    </Button>
                  </div>
                </form>
              )}
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Contact Details */}
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4">Informations de contact</h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <info.icon className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <h4 className="font-medium">{info.title}</h4>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-muted-foreground text-sm">
                          {info.action && info.action.startsWith("http") ? (
                            <a 
                              href={info.action} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="hover:text-primary transition-colors"
                            >
                              {detail}
                            </a>
                          ) : info.action && info.action.startsWith("tel") ? (
                            <a 
                              href={info.action}
                              className="hover:text-primary transition-colors"
                            >
                              {detail}
                            </a>
                          ) : info.action && info.action.startsWith("mailto") ? (
                            <a 
                              href={info.action}
                              className="hover:text-primary transition-colors"
                            >
                              {detail}
                            </a>
                          ) : (
                            detail
                          )}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Opening Hours */}
            <Card className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Clock className="h-5 w-5 text-primary" />
                <h3 className="text-xl font-bold">Horaires d'ouverture</h3>
              </div>
              <div className="space-y-2">
                {openingHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="font-medium">{schedule.day}</span>
                    <span className="text-muted-foreground">{schedule.hours}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-6 bg-gradient-to-br from-kif-green/10 to-car-red/10">
              <h3 className="text-xl font-bold mb-4">Contact rapide</h3>
              <div className="space-y-3">
                <Button 
                  className="w-full whatsapp-pulse text-white"
                  onClick={() => window.open("https://wa.me/213555123456", "_blank")}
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
                  Appeler maintenant
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Map Section */}
        <section className="mt-12">
          <Card className="p-6">
            <h3 className="text-xl font-bold mb-4">Notre localisation</h3>
            <div className="bg-muted rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Carte Google Maps à intégrer
                  <br />
                  123 Avenue de l'Indépendance, Alger
                </p>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Contact;