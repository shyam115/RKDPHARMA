import { PublicLayout } from "@/components/layout/PublicLayout";
import { Link } from "wouter";

export default function Sitemap() {
  const links = [
    { section: "Main Pages", items: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
    ]},
    { section: "Products & Brands", items: [
      { label: "All Products", href: "/products" },
      { label: "Brands", href: "/brands" },
    ]},
    { section: "Resources", items: [
      { label: "Gallery", href: "/gallery" },
      { label: "Careers", href: "/careers" },
      { label: "FAQs", href: "/faqs" },
      { label: "Testimonials", href: "/testimonials" },
    ]},
    { section: "Legal", items: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Disclaimer", href: "/disclaimer" },
    ]}
  ];

  return (
    <PublicLayout>
      <div className="bg-slate-50 py-12 border-b border-slate-200">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-slate-900">Sitemap</h1>
        </div>
      </div>
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {links.map((section, idx) => (
            <div key={idx}>
              <h2 className="font-bold text-lg mb-4 text-primary">{section.section}</h2>
              <ul className="space-y-2 text-slate-600">
                {section.items.map(item => (
                  <li key={item.href}>
                    <Link href={item.href}>
                      <span className="hover:text-primary hover:underline cursor-pointer">{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}
