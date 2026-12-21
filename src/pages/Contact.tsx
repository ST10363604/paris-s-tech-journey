import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MessageSquare, Clock } from "lucide-react";
import Footer from "@/components/Footer";
import JarisAssistant from "@/components/JarisAssistant";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "parrynetili@gmail.com",
    href: "mailto:parrynetili@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+27 61 967 7375",
    href: "tel:+27619677375",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Krugersdorp, South Africa",
    href: null,
  },
  {
    icon: Clock,
    label: "Timezone",
    value: "SAST (UTC+2)",
    href: null,
  },
];

const Contact = () => {
  return (
    <div className="min-h-screen bg-background particles-bg">
      {/* Grid background */}
      <div className="fixed inset-0 grid-bg opacity-20 pointer-events-none" />
      
      {/* Gradient orbs */}
      <div className="fixed top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-40 left-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

      <main className="relative z-10 container mx-auto px-4 pt-12 pb-32">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block text-sm font-medium tracking-[0.2em] uppercase text-primary mb-4"
          >
            Get in Touch
          </motion.span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold">
            <span className="text-gradient">Contact Me</span>
          </h1>
          <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            Have a project in mind or want to discuss opportunities? Reach me directly through any of the channels below!
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto space-y-6">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="glass-strong rounded-2xl p-6 border border-white/10">
              <h2 className="text-xl font-display font-bold text-foreground mb-6 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-primary" />
                Contact Information
              </h2>
              
              <div className="space-y-4">
                {contactInfo.map((item, index) => {
                  const Icon = item.icon;
                  const content = (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors"
                    >
                      <div className="p-2.5 rounded-lg bg-primary/10 border border-primary/20">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">
                          {item.label}
                        </p>
                        <p className="text-foreground font-medium">{item.value}</p>
                      </div>
                    </motion.div>
                  );

                  return item.href ? (
                    <a key={item.label} href={item.href} className="block">
                      {content}
                    </a>
                  ) : (
                    <div key={item.label}>{content}</div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Availability card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="glass rounded-xl p-4 border border-green-500/20 bg-green-500/5"
          >
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
              <div>
                <p className="font-medium text-foreground">Available for opportunities</p>
                <p className="text-sm text-muted-foreground">
                  Seeking junior software development, business systems, or IT analyst roles
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <JarisAssistant />
      <Footer />
    </div>
  );
};

export default Contact;
