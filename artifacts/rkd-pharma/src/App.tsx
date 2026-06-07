import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/lib/auth";

// Public Pages
import Home from "@/pages/home";
import About from "@/pages/about";
import Products from "@/pages/products/index";
import ProductDetail from "@/pages/products/[id]";
import Brands from "@/pages/brands";
import Gallery from "@/pages/gallery";
import Careers from "@/pages/careers";
import Faqs from "@/pages/faqs";
import Testimonials from "@/pages/testimonials";
import Contact from "@/pages/contact";
import { PrivacyPolicy, TermsConditions, Disclaimer } from "@/pages/static";
import Sitemap from "@/pages/sitemap";
import NotFound from "@/pages/not-found";

// Admin Pages
import AdminLogin from "@/pages/admin/login";
import Dashboard from "@/pages/admin/dashboard";
import AdminProducts from "@/pages/admin/products";
import AdminBrands from "@/pages/admin/brands";
import AdminGallery from "@/pages/admin/gallery";
import AdminInquiries from "@/pages/admin/inquiries";
import AdminTestimonials from "@/pages/admin/testimonials";
import AdminFaqs from "@/pages/admin/faqs";
import AdminCareers from "@/pages/admin/careers";
import AdminHomeCMS from "@/pages/admin/home-cms";
import AdminAboutCMS from "@/pages/admin/about-cms";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/products" component={Products} />
      <Route path="/products/:id" component={ProductDetail} />
      <Route path="/brands" component={Brands} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/careers" component={Careers} />
      <Route path="/faqs" component={Faqs} />
      <Route path="/testimonials" component={Testimonials} />
      <Route path="/contact" component={Contact} />
      <Route path="/privacy" component={PrivacyPolicy} />
      <Route path="/terms" component={TermsConditions} />
      <Route path="/disclaimer" component={Disclaimer} />
      <Route path="/sitemap" component={Sitemap} />
      
      {/* Admin Routes */}
      <Route path="/admin" component={AdminLogin} />
      <Route path="/admin/dashboard" component={Dashboard} />
      <Route path="/admin/products" component={AdminProducts} />
      <Route path="/admin/brands" component={AdminBrands} />
      <Route path="/admin/gallery" component={AdminGallery} />
      <Route path="/admin/inquiries" component={AdminInquiries} />
      <Route path="/admin/testimonials" component={AdminTestimonials} />
      <Route path="/admin/faqs" component={AdminFaqs} />
      <Route path="/admin/careers" component={AdminCareers} />
      <Route path="/admin/home-cms" component={AdminHomeCMS} />
      <Route path="/admin/about-cms" component={AdminAboutCMS} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
