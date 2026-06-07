import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold text-white mb-4">RKD Pharma</h3>
          <p className="text-sm leading-relaxed mb-4">
            Trusted pharmaceutical distributor in Ahmedabad, providing life-saving drugs, emergency medicines, and specialty injections since 2012.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about"><span className="hover:text-white cursor-pointer">About Us</span></Link></li>
            <li><Link href="/products"><span className="hover:text-white cursor-pointer">Products</span></Link></li>
            <li><Link href="/brands"><span className="hover:text-white cursor-pointer">Brands</span></Link></li>
            <li><Link href="/gallery"><span className="hover:text-white cursor-pointer">Gallery</span></Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white mb-4">Information</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/contact"><span className="hover:text-white cursor-pointer">Contact Us</span></Link></li>
            <li><Link href="/careers"><span className="hover:text-white cursor-pointer">Careers</span></Link></li>
            <li><Link href="/faqs"><span className="hover:text-white cursor-pointer">FAQs</span></Link></li>
            <li><Link href="/privacy"><span className="hover:text-white cursor-pointer">Privacy Policy</span></Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white mb-4">Contact</h4>
          <address className="text-sm not-italic space-y-2">
            <p>A-20 Raj Shopping Center,<br/>Near Swagat Hall & Umiya Hospital,<br/>Ranip, Ahmedabad - 382480</p>
            <p className="mt-4"><strong>Rakesh Patel:</strong> +91 9537731072</p>
            <p><strong>Amit Patel:</strong> +91 9825007296</p>
            <p><strong>Email:</strong> rkdpharma73@yahoo.com</p>
          </address>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-8 pt-8 border-t border-slate-800 text-sm text-center">
        <p>&copy; {new Date().getFullYear()} RKD Pharma. All rights reserved.</p>
      </div>
    </footer>
  );
}
