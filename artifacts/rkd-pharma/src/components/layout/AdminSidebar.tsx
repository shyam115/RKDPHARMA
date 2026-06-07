import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth";
import { 
  LayoutDashboard, 
  Package, 
  Tags, 
  Image as ImageIcon, 
  MessageSquare, 
  Star, 
  HelpCircle, 
  Briefcase, 
  Home, 
  Info,
  LogOut
} from "lucide-react";

export function AdminSidebar() {
  const [location] = useLocation();
  const { logout } = useAuth();

  const links = [
    { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/products", label: "Products", icon: Package },
    { href: "/admin/brands", label: "Brands", icon: Tags },
    { href: "/admin/gallery", label: "Gallery", icon: ImageIcon },
    { href: "/admin/inquiries", label: "Inquiries", icon: MessageSquare },
    { href: "/admin/testimonials", label: "Testimonials", icon: Star },
    { href: "/admin/faqs", label: "FAQs", icon: HelpCircle },
    { href: "/admin/careers", label: "Careers", icon: Briefcase },
    { href: "/admin/home-cms", label: "Home CMS", icon: Home },
    { href: "/admin/about-cms", label: "About CMS", icon: Info },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-full shrink-0">
      <div className="p-6">
        <h2 className="text-2xl font-bold text-white">RKD Admin</h2>
      </div>
      <nav className="flex-1 overflow-y-auto px-4 space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location === link.href || location.startsWith(`${link.href}/`);
          return (
            <Link key={link.href} href={link.href}>
              <span className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer",
                isActive ? "bg-primary text-primary-foreground" : "hover:bg-slate-800 hover:text-white"
              )}>
                <Icon size={18} />
                {link.label}
              </span>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-slate-800">
        <button 
          onClick={() => {
            logout();
            window.location.href = "/admin";
          }}
          className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-sm font-medium text-red-400 hover:bg-slate-800 hover:text-red-300 transition-colors"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
