import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Users, Award, Clock } from "lucide-react";
import { motion } from "framer-motion";

const About = () => {
  const features = [
    {
      icon: Users,
      title: "Individuální přístup",
      description: "Osobní pozornost k pochopení vašich jedinečných pojistných potřeb"
    },
    {
      icon: Award,
      title: "Odbornost v oboru",
      description: "Dlouholeté zkušenosti v pojišťovacím odvětví"
    },
    {
      icon: CheckCircle,
      title: "Více pojistitelů",
      description: "Přístup k předním pojišťovnám pro nejlepší možnosti krytí"
    },
    {
      icon: Clock,
      title: "Rychlá odezva",
      description: "Rychlé nabídky a rychlá zákaznická podpora"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Proč si vybrat Ing. Pavel Mihalo?
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Jako nezávislý pojišťovací makléř pracuji pro vás, ne pro pojišťovny. 
              Mým cílem je najít správné krytí za správnou cenu, což vám i vaší rodině 
              poskytne klid na duši.
            </p>
            
            <div className="space-y-4">
              {[
                "Nezávislý makléř s přístupem k více pojišťovnám",
                "Individuální přístup přizpůsobený vašim specifickým potřebám",
                "Konkurenceschopné sazby a komplexní možnosti krytí"
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <CheckCircle className="w-6 h-6 text-success-green mt-1 flex-shrink-0" />
                  <p className="text-muted-foreground">{item}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 h-full hover:scale-105">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 bg-trust-light rounded-full flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="w-6 h-6 text-trust-navy" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
