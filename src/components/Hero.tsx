import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-insurance.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
        style={{ backgroundImage: `url(${heroImage})` }} 
      />
      <div className="absolute inset-0 bg-gradient-to-r from-trust-navy/80 to-trust-blue/60" />
      
      <div className="relative container mx-auto px-6 text-center text-white">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-6xl font-bold mb-6 leading-tight"
        >
          <span className="text-transparent bg-gradient-to-r from-white to-trust-light bg-clip-text">
            Ing. Pavel Mihalo
          </span>
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="block text-4xl md:text-5xl mt-2"
          >
            Váš důvěryhodný pojišťovací makléř
          </motion.span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90"
        >
          Nezávislý makléř pomáhající jednotlivcům i firmám najít správné krytí 
          pro životní, majetkové, auto, zdravotní a podnikatelské pojištění.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button 
            size="lg" 
            className="bg-white text-trust-navy hover:bg-trust-light transition-all duration-300 shadow-lg hover:scale-105" 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Získat bezplatnou nabídku
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-white text-black hover:bg-white hover:text-trust-navy transition-all duration-300 hover:scale-105" 
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Dozvědět se více
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
