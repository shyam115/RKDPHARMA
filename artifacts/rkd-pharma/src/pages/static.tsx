import { PublicLayout } from "@/components/layout/PublicLayout";

export default function StaticPage({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <PublicLayout>
      <div className="bg-slate-50 py-12 border-b border-slate-200">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
        </div>
      </div>
      <div className="container mx-auto px-4 py-12 max-w-4xl prose prose-slate">
        {children}
      </div>
    </PublicLayout>
  );
}

export function PrivacyPolicy() {
  return (
    <StaticPage title="Privacy Policy">
      <h2>Information We Collect</h2>
      <p>We may collect personal information such as your name, email address, phone number, and hospital/clinic details when you contact us through our website or place an order.</p>
      <h2>How We Use Your Information</h2>
      <p>We use the information we collect to process your orders, respond to your inquiries, improve our services, and communicate with you about products or offers that may be relevant to your practice.</p>
      <h2>Information Sharing</h2>
      <p>We do not sell, trade, or rent your personal identification information to others. We may share generic aggregated demographic information not linked to any personal identification information regarding visitors and users with our business partners.</p>
      <h2>Security</h2>
      <p>We adopt appropriate data collection, storage, and processing practices and security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal information.</p>
    </StaticPage>
  );
}

export function TermsConditions() {
  return (
    <StaticPage title="Terms & Conditions">
      <h2>General Terms</h2>
      <p>By accessing this website, you are agreeing to be bound by these website Terms and Conditions of Use, all applicable laws, and regulations, and agree that you are responsible for compliance with any applicable local laws.</p>
      <h2>Product Information</h2>
      <p>The information provided on this website regarding products, compositions, and uses is for general informational purposes only. It is not intended to substitute for professional medical advice, diagnosis, or treatment.</p>
      <h2>Orders and Supply</h2>
      <p>RKD Pharma supplies medicines only to licensed hospitals, clinics, pharmacies, and registered medical practitioners. Valid drug licenses and registration certificates must be provided before finalizing any supply contract.</p>
      <h2>Liability</h2>
      <p>While we strive to provide accurate and up-to-date information, RKD Pharma makes no warranties or representations as to the accuracy or completeness of the content provided on this site.</p>
    </StaticPage>
  );
}

export function Disclaimer() {
  return (
    <StaticPage title="Disclaimer">
      <h2>Medical Disclaimer</h2>
      <p>The contents of this website are for informational purposes only. The information should not be used for diagnosing or treating a health problem or disease. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.</p>
      <h2>Product Availability</h2>
      <p>Product availability is subject to change without notice. The display of a product on this website does not guarantee that the product is currently in stock or available for immediate delivery.</p>
    </StaticPage>
  );
}
