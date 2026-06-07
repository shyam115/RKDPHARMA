import { Link } from "wouter";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0f172a] text-slate-400 py-16 border-t-4 border-secondary">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link href="/">
            <span className="text-2xl font-bold text-white tracking-tight cursor-pointer flex items-center gap-2">
              <div className="w-8 h-8 bg-secondary rounded flex items-center justify-center text-white">
                <span className="text-lg">R</span>
              </div>
              RKD Pharma
            </span>
          </Link>
          <p className="text-sm leading-relaxed text-slate-400">
            Trusted B2B pharmaceutical distributor in Ahmedabad, providing life-saving drugs, emergency medicines, antibiotics, and ICU medicines for hospitals and clinics across Gujarat since 2012.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold text-white text-lg mb-6 uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-3 text-sm font-medium">
            <li><Link href="/about"><span className="hover:text-secondary transition-colors cursor-pointer">About Us</span></Link></li>
            <li><Link href="/products"><span className="hover:text-secondary transition-colors cursor-pointer">Products</span></Link></li>
            <li><Link href="/brands"><span className="hover:text-secondary transition-colors cursor-pointer">Brands</span></Link></li>
            <li><Link href="/gallery"><span className="hover:text-secondary transition-colors cursor-pointer">Gallery</span></Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold text-white text-lg mb-6 uppercase tracking-wider">Support</h4>
          <ul className="space-y-3 text-sm font-medium">
            <li><Link href="/contact"><span className="hover:text-secondary transition-colors cursor-pointer">Contact Us</span></Link></li>
            <li><Link href="/careers"><span className="hover:text-secondary transition-colors cursor-pointer">Careers</span></Link></li>
            <li><Link href="/faqs"><span className="hover:text-secondary transition-colors cursor-pointer">FAQs</span></Link></li>
            <li><Link href="/privacy"><span className="hover:text-secondary transition-colors cursor-pointer">Privacy Policy</span></Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold text-white text-lg mb-6 uppercase tracking-wider">Contact Info</h4>
          <address className="text-sm not-italic space-y-4">
            <p className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
              <span>A-20 Raj Shopping Center,<br/>Near Swagat Hall & Umiya Hospital,<br/>Ranip, Ahmedabad - 382480</span>
            </p>
            <p className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-secondary shrink-0" />
              <span><strong>Phone:</strong> +91 9537731072</span>
            </p>
            <p className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-secondary shrink-0" />
              <span><strong>Email:</strong> rkdpharma73@yahoo.com</span>
            </p>
          </address>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
        <p>&copy; {new Date().getFullYear()} RKD Pharma. All rights reserved.</p>
        <p>Built with precision & care.</p>
      </div>
    </footer>
  );
}
