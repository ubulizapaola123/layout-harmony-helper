import { Link, useLocation } from "react-router-dom";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const location = useLocation();
  
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Work", path: "/work" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center py-4 px-4">
      <div className="flex items-center gap-8 bg-background/80 backdrop-blur-md px-6 py-2 rounded-full border border-border shadow-sm">
        <Link to="/" className="font-heading text-lg font-semibold text-foreground">
          NexaTech Rwanda
        </Link>
        
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === link.path
                  ? "text-primary"
                  : "text-muted-foreground"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
        
        <Link to="/contact">
          <Button size="sm" className="rounded-full gap-2">
            <Phone className="w-3 h-3" />
            Say hi
          </Button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
