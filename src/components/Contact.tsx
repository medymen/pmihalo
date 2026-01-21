import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

const formSchema = z.object({
  firstName: z.string()
    .min(1, { message: "Jméno je povinné" })
    .max(50, { message: "Jméno může mít maximálně 50 znaků" })
    .regex(/^[a-zA-ZáčďéěíňóřšťúůýžÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ\s\-']+$/, { message: "Jméno obsahuje neplatné znaky" }),
  lastName: z.string()
    .min(1, { message: "Příjmení je povinné" })
    .max(50, { message: "Příjmení může mít maximálně 50 znaků" })
    .regex(/^[a-zA-ZáčďéěíňóřšťúůýžÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ\s\-']+$/, { message: "Příjmení obsahuje neplatné znaky" }),
  email: z.string()
    .min(1, { message: "E-mail je povinný" })
    .email({ message: "Neplatná e-mailová adresa" })
    .max(255, { message: "E-mail může mít maximálně 255 znaků" }),
  phone: z.string()
    .min(1, { message: "Telefonní číslo je povinné" })
    .max(20, { message: "Telefonní číslo může mít maximálně 20 znaků" })
    .regex(/^[0-9\s\-\+\(\)]+$/, { message: "Telefonní číslo obsahuje neplatné znaky" }),
  insuranceType: z.string()
    .min(1, { message: "Vyberte typ pojištění" }),
  message: z.string()
    .max(1000, { message: "Zpráva může mít maximálně 1000 znaků" })
    .optional()
    .or(z.literal("")),
});

type FormData = z.infer<typeof formSchema>;

const Contact = () => {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      insuranceType: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    try {
      // For now, just show success message
      // Backend integration will be added later
      console.log("Form submitted with validated data:", {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        insuranceType: data.insuranceType,
        messageLength: data.message?.length || 0,
      });
      toast.success("Děkujeme za vaši zprávu! Brzy vás budeme kontaktovat.");
      form.reset();
    } catch (error) {
      toast.error("Něco se pokazilo. Zkuste to prosím znovu.");
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Zavolejte mi",
      content: "377 919 291 - 2"
    },
    {
      icon: Mail,
      title: "Napište mi",
      content: "maklerstvi@mihalo.cz"
    },
    {
      icon: MapPin,
      title: "Navštivte mě",
      content: "Modřínova 2436/2\n326 00 Plzeň"
    },
    {
      icon: Clock,
      title: "Otevírací doba",
      content: "Po-Pá: 8:00 - 18:00\nSo: 9:00 - 14:00"
    }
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
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
      },
    },
  };

  const insuranceOptions = [
    { value: "life", label: "Životní pojištění" },
    { value: "property", label: "Pojištění majetku" },
    { value: "auto", label: "Autopojištění" },
    { value: "health", label: "Zdravotní pojištění" },
    { value: "business", label: "Podnikatelské pojištění" },
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-trust-light/20 to-background">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Získejte bezplatnou nabídku ještě dnes
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Připraveni chránit to, na čem nejvíce záleží? Kontaktujte mě pro individuální pojistnou nabídku 
            a zjistěte, jak vám mohu pomoci ušetřit peníze a přitom získat lepší krytí.
          </p>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            <Card className="shadow-xl border-border/50">
              <CardHeader>
                <CardTitle className="text-2xl text-center">Požádejte o vaši nabídku</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input 
                                placeholder="Jméno" 
                                {...field} 
                                className="focus:ring-2 focus:ring-trust-blue focus:border-transparent"
                                maxLength={50}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input 
                                placeholder="Příjmení" 
                                {...field}
                                className="focus:ring-2 focus:ring-trust-blue focus:border-transparent"
                                maxLength={50}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input 
                              type="email" 
                              placeholder="E-mailová adresa" 
                              {...field}
                              className="focus:ring-2 focus:ring-trust-blue focus:border-transparent"
                              maxLength={255}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input 
                              type="tel" 
                              placeholder="Telefonní číslo" 
                              {...field}
                              className="focus:ring-2 focus:ring-trust-blue focus:border-transparent"
                              maxLength={20}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="insuranceType"
                      render={({ field }) => (
                        <FormItem>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="focus:ring-2 focus:ring-trust-blue focus:border-transparent">
                                <SelectValue placeholder="Vyberte typ pojištění" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {insuranceOptions.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Textarea 
                              placeholder="Řekněte mi o vašich pojistných potřebách..."
                              rows={4}
                              {...field}
                              className="focus:ring-2 focus:ring-trust-blue focus:border-transparent resize-none"
                              maxLength={1000}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <Button 
                      type="submit" 
                      className="w-full hover:scale-[1.02] transition-transform" 
                      size="lg"
                      disabled={form.formState.isSubmitting}
                    >
                      {form.formState.isSubmitting ? "Odesílání..." : "Získat bezplatnou nabídku"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>
          
          {/* Contact Information */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-6"
          >
            {contactInfo.map((info, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
                  <CardContent className="pt-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-trust-navy rounded-full flex items-center justify-center">
                        <info.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{info.title}</h3>
                        <p className="text-muted-foreground whitespace-pre-line">{info.content}</p>
                      </div>
                    </div>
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

export default Contact;
