import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import heroBg from "@/assets/hero-bg.jpg";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message sent!",
      description: "We'll get back to you as soon as possible."
    });
    setFormData({ name: "", phone: "", email: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <Layout>
      {/* Contact Section */}
      <section className="pt-32 pb-24 bg-navy text-primary-foreground relative min-h-screen">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-medium mb-4">
              Ready to bring your vision to life?
            </h1>
            <p className="text-primary-foreground/70 max-w-xl mx-auto">
              Connect with us to discuss how we can collaborate and turn your ideas into impactful designs.
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-primary-foreground/70 mb-2">Name</label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="bg-background/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-primary-foreground/70 mb-2">Phone Number</label>
                <Input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="bg-background/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm text-primary-foreground/70 mb-2">Email</label>
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="jane@gmail.com"
                className="bg-background/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm text-primary-foreground/70 mb-2">Message</label>
              <Textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Enter your message"
                rows={4}
                className="bg-background/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 resize-none"
                required
              />
            </div>
            
            <Button type="submit" className="w-full rounded-lg">
              Submit
            </Button>
          </form>
          
          <div className="text-center mt-12">
            <p className="font-heading text-xl mb-4">Or email us directly</p>
            <a href="mailto:nexatech347@gmail.com">
              <Button variant="outline" className="rounded-full gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Mail className="w-4 h-4" />
                nexatech347@gmail.com
              </Button>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
