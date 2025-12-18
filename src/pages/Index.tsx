import Layout from "@/components/Layout";
import ServiceTag from "@/components/ServiceTag";
import FeatureCard from "@/components/FeatureCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Lightbulb, Users, Trophy, Cpu, Rocket, Phone } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import teamLead from "@/assets/team-lead.jpg";
import teamGrid from "@/assets/team-grid.jpg";

const Index = () => {
  const services = ["AI Solutions", "Cloud Solutions", "Tech Solutions", "Web Development"];
  
  const features = [
    {
      icon: Lightbulb,
      title: "Strategic Project Thinking",
      description: "We design with your business goals in mind, ensuring impactful results."
    },
    {
      icon: Users,
      title: "Collaborative Process",
      description: "We work closely with you, blending your vision with our creative expertise."
    },
    {
      icon: Trophy,
      title: "Proven Track Record",
      description: "Our success is reflected in the achievements of our satisfied clients."
    },
    {
      icon: Cpu,
      title: "Modern Technology",
      description: "Leveraging cutting-edge technology to enhance efficiency, precision, and sustainability in every project."
    },
    {
      icon: Rocket,
      title: "Innovation Engineers",
      description: "A passionate team of African tech innovators dedicated to building solutions that transform entire business ecosystems across the continent."
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center pt-20"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom'
        }}
      >
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <p className="font-heading text-xl md:text-2xl lg:text-3xl italic text-foreground/90 leading-relaxed mb-12 animate-fade-in">
            We blend cutting-edge technology with African innovation to build solutions that transform entire business ecosystems. Our commitment to excellence, scalability, and sustainability ensures every tech solution we create contributes to Rwanda's emergence as Africa's premier tech destination.
          </p>
          
          <div className="flex flex-wrap justify-center gap-3 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            {services.map((service) => (
              <ServiceTag key={service} label={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <h2 className="font-heading text-3xl md:text-4xl font-medium mb-16">
            Developers. Big Minds Discovers. Lifelong<br />learners Workers.
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="font-heading text-xl font-semibold mb-4">Our Story</h3>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Founded with a passion for solving african problems and a commitment to innovation, our team has grown from a small team of enthusiasts to a leading design studio. Over the years, we've partnered with startups and companies at every stage, helping them scale by delivering cutting-edge digital products and solutions. Our journey is fueled by creativity, collaboration, and a relentless pursuit of excellence.
              </p>
              
              <h3 className="font-heading text-xl font-semibold mb-4">About Us</h3>
              <p className="text-muted-foreground leading-relaxed mb-8">
                At NexaTech Rwanda, we believe in the power of design to drive success. Our team is a diverse group of creatives and strategists, all dedicated to turning your vision into reality. Whether it's crafting a brand identity, developing a seamless user experience, or building a scalable product, we bring a wealth of experience and a fresh perspective to every project.
              </p>
              
              <Link to="/about">
                <Button className="rounded-full">Join Us</Button>
              </Link>
            </div>
            
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <img 
                  src={teamLead} 
                  alt="NexaTech team member" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-6 text-center">
          <span className="inline-block px-4 py-1 border border-border rounded-full text-sm text-muted-foreground mb-6">
            Our Developers
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-medium mb-4">
            Meet Our Developers Who Are Changing Africa Tech
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-12">
            Get to know the visionaries dedicated to making Rwanda the continent's premier tech hub.
          </p>
          
          <div className="max-w-2xl mx-auto">
            <img 
              src={teamGrid} 
              alt="NexaTech team grid" 
              className="w-full rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background relative">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 border border-border rounded-full text-sm text-muted-foreground bg-background mb-6">
              Features
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-medium mb-4">
              What sets us apart?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Every detail counts. Discover how our tailored solutions elevate your brand, ensuring flawless execution and stunning results.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.slice(0, 3).map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 max-w-4xl mx-auto">
            {features.slice(3).map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/contact">
              <Button className="rounded-full gap-2">
                <Phone className="w-4 h-4" />
                Book a call
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
