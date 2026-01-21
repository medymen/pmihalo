import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Home, Car, Heart, Building, Plane } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Shield,
    title: "Životní pojištění",
    description: "Chraňte finanční budoucnost své rodiny s komplexním životním pojištěním přizpůsobeným vašim potřebám.",
  },
  {
    icon: Home,
    title: "Pojištění majetku", 
    description: "Zabezpečte svůj domov a majetek pojištěním, které pokryje to, na čem vám nejvíce záleží.",
  },
  {
    icon: Car,
    title: "Autopojištění",
    description: "Jezte s klidem vědomím, že máte správné autopojištění za konkurenceschopné ceny.",
  },
  {
    icon: Heart,
    title: "Zdravotní pojištění",
    description: "Získejte přístup ke kvalitní zdravotní péči s pojistným plánem, který vyhovuje vašemu rozpočtu i zdravotním potřebám.",
  },
  {
    icon: Building,
    title: "Podnikatelské pojištění",
    description: "Chraňte svůj podnikatelský majetek a činnost s komplexními komerčními pojišťovacími řešeními.",
  },
  {
    icon: Plane,
    title: "Cestovní pojištění",
    description: "Cestujte s jistotou díky komplexnímu pojištění, které vás ochrání v zahraničí i na dovolené.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gradient-to-b from-background to-trust-light/20">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Komplexní pojišťovací řešení
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Od osobní ochrany po podnikové krytí vám pomáhám najít perfektní pojišťovací 
            řešení, která vyhovují vašim jedinečným potřebám a rozpočtu.
          </p>
        </motion.div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card 
                className="group hover:shadow-xl transition-all duration-300 border-border/50 hover:border-trust-blue/30 bg-card/50 backdrop-blur-sm h-full"
              >
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-trust-navy to-trust-blue rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground text-center">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
