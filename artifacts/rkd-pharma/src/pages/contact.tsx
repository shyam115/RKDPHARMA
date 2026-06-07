import { PublicLayout } from "@/components/layout/PublicLayout";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock, Send, Building } from "lucide-react";
import { useSubmitContact } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const submitContact = useSubmitContact();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitContact.mutate(
      { data: formData },
      {
        onSuccess: () => {
          toast({
            title: "Message Sent Successfully",
            description: "Our team will get back to you shortly.",
          });
          setFormData({
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
          });
        },
        onError: () => {
          toast({
            variant: "destructive",
            title: "Transmission Failed",
            description: "Could not send message. Please try calling us directly.",
          });
        },
      },
    );
  };

  return (
    <PublicLayout>
      <div className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-luminosity"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-block px-3 py-1 rounded-full glass-dark text-secondary text-sm font-bold uppercase tracking-wider mb-6">
            Support
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Contact Us</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
            We are here to assist hospitals, clinics, and pharmacies with their
            critical medicine requirements 24/7.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-slate-900 tracking-tight">
                Get in Touch
              </h2>
              <div className="w-16 h-1 bg-secondary mb-6"></div>
              <p className="text-slate-600 font-light leading-relaxed text-lg mb-8">
                Reach out to us for bulk orders, special pricing,
                or emergency requirements. Our team operates with urgency and
                precision.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div className="pt-1">
                  <h4 className="font-bold text-sm text-slate-400 uppercase tracking-wider mb-2">Corporate Office</h4>
                  <p className="text-slate-900 font-medium leading-relaxed">
                    A-20 Raj Shopping Center,<br />Near Swagat Hall & Umiya Hospital,<br />Ranip, Ahmedabad - 382480
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5 text-secondary" />
                </div>
                <div className="pt-1">
                  <h4 className="font-bold text-sm text-slate-400 uppercase tracking-wider mb-2">Direct Line</h4>
                  <p className="text-slate-900 font-medium text-lg">Amit Patel: +91 9537731072</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5 text-accent" />
                </div>
                <div className="pt-1">
                  <h4 className="font-bold text-sm text-slate-400 uppercase tracking-wider mb-2">Email Address</h4>
                  <p className="text-slate-900 font-medium text-lg">rkdpharma73@yahoo.com</p>
                </div>
              </div>

              <div className="flex items-start gap-5 border-t border-slate-100 pt-8">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center shrink-0">
                  <Clock className="h-5 w-5 text-slate-500" />
                </div>
                <div className="pt-1">
                  <h4 className="font-bold text-sm text-slate-400 uppercase tracking-wider mb-2">Business Hours</h4>
                  <p className="text-slate-900 font-medium mb-1">
                    Monday - Saturday: 9:00 AM - 8:00 PM
                  </p>
                  <p className="text-primary font-bold text-sm">
                    Available 24/7 for emergency ICU requirements
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-white p-8 md:p-12 border border-slate-200 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] pointer-events-none"></div>
              <h3 className="text-2xl font-bold mb-8 text-slate-900">
                Send an Inquiry
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-slate-500 font-semibold uppercase tracking-wider text-xs">Full Name / Hospital</Label>
                    <Input
                      id="name"
                      required
                      className="h-12 bg-slate-50 border-slate-200 focus-visible:ring-primary rounded-none"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-slate-500 font-semibold uppercase tracking-wider text-xs">Phone Number</Label>
                    <Input
                      id="phone"
                      required
                      className="h-12 bg-slate-50 border-slate-200 focus-visible:ring-primary rounded-none"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-slate-500 font-semibold uppercase tracking-wider text-xs">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      className="h-12 bg-slate-50 border-slate-200 focus-visible:ring-primary rounded-none"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-slate-500 font-semibold uppercase tracking-wider text-xs">Subject / Requirement</Label>
                    <Input
                      id="subject"
                      required
                      className="h-12 bg-slate-50 border-slate-200 focus-visible:ring-primary rounded-none"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-slate-500 font-semibold uppercase tracking-wider text-xs">Detailed Message</Label>
                  <Textarea
                    id="message"
                    rows={6}
                    required
                    className="bg-slate-50 border-slate-200 focus-visible:ring-primary rounded-none resize-none"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-white h-14 text-lg font-bold rounded-none mt-4"
                  disabled={submitContact.isPending}
                >
                  {submitContact.isPending ? (
                    "Transmitting..."
                  ) : (
                    <>
                      Send Message <Send className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="w-full h-[500px] bg-slate-200 mt-10 border-t border-slate-200 grayscale contrast-125 mix-blend-multiply opacity-80 hover:grayscale-0 hover:opacity-100 hover:mix-blend-normal transition-all duration-700">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.077227361845!2d72.56947261542478!3d23.05763958493522!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e847c0bc8965f%3A0xc47f8c0576a0fb43!2sRanip%2C%20Ahmedabad%2C%20Gujarat%20382480!5e0!3m2!1sen!2sin!4v1655000000000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="RKD Pharma Location"
        ></iframe>
      </div>
    </PublicLayout>
  );
}
