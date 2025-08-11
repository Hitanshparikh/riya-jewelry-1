import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";

const navItems = [
  { to: "/collections", label: "Collections" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Offerings" },
  { to: "/contact", label: "Contact" },
  { to: "/instagram", label: "Instagram" },
];

const Header = () => {
  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-md transition-colors ${
      isActive ? "bg-muted text-primary" : "hover:bg-muted/60"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <Link to="/" className="font-semibold tracking-tight">
          Riya Jewelry
        </Link>

        <nav className="flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end className={linkCls}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="hero" size="sm">
            <a href="https://wa.me/17149097528" aria-label="Chat on WhatsApp">WhatsApp</a>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
