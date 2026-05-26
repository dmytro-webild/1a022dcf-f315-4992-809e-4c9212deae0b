"use client";

import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import { Sparkles, Crown, Gem, HeartHandshake, PartyPopper, Scissors, LeafyGreen, Paintbrush } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
      contentWidth="mediumSmall"
      sizing="largeSizeMediumTitles"
      background="circleGradient"
      cardStyle="subtle-shadow"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="solid"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="BJ Saloon Lahore"
          navItems={[
            { name: "Home", id: "#hero" },
            { name: "Services", id: "#services" },
            { name: "Gallery", id: "#gallery" },
            { name: "Testimonials", id: "#testimonials" },
            { name: "Contact", id: "#contact" }
          ]}
          button={{
            text: "Book Now for Eid",            href: "https://wa.me/923360093234?text=Hello%2C%20I%27d%20like%20to%20book%20an%20Eid%20special%20appointment!"
          }}
          logoSrc="http://img.b2bpic.net/free-vector/vip-background-design_1115-732.jpg"
          logoAlt="BJ Saloon Lahore Logo"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Radiant Beauty for Eid"
          description="Celebrate Eid with an unforgettable transformation. Experience luxury bridal makeup, party looks, and exquisite hair styling at BJ Saloon Lahore."
          background={{"variant":"radial-gradient"}}
          buttons={[
            { text: "Book Now for Eid", href: "https://wa.me/923360093234?text=Hello%2C%20I%27d%20like%20to%20book%20an%20Eid%20special%20appointment!" },
            { text: "Explore Services", href: "#services" }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/portrait-young-woman-black-sweater-standing-posing_114579-58753.jpg"
          imageAlt="Elegant woman with festive makeup"
          mediaAnimation="slide-up"
          imagePosition="right"
          fixedMediaHeight={true}
          useInvertedBackground={true}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureBorderGlow
          features={[
            { icon: Sparkles, title: "Expert Stylists", description: "Our team of seasoned professionals is dedicated to bringing your vision to life with precision and passion." },
            { icon: Crown, title: "Luxury Experience", description: "Indulge in a relaxing and opulent environment, where every detail is crafted for your comfort and satisfaction." },
            { icon: Gem, title: "Premium Products", description: "We use only the finest, high-quality products to ensure stunning results and lasting beauty." },
            { icon: HeartHandshake, title: "Bridal Makeup", description: "Stunning bridal looks for your special day, meticulously crafted to enhance your natural beauty." },
            { icon: PartyPopper, title: "Party Makeup", description: "Glamorous and elegant makeup for any occasion, from subtle enhancements to dramatic transformations." },
            { icon: Scissors, title: "Hair Styling", description: "From classic updos to trendy cuts and colors, our experts create the perfect hair for every style." },
            { icon: LeafyGreen, title: "Facial Treatments", description: "Rejuvenating facials for a healthy, glowing complexion, customized to your skin's unique needs." },
            { icon: Paintbrush, title: "Mehndi Art", description: "Intricate and beautiful mehndi designs, perfect for Eid celebrations and special events." }
          ]}
          animationType="slide-up"
          title="Experience the BJ Saloon Difference"
          description="At BJ Saloon Lahore, we blend artistry with expertise to create your perfect look for Eid and beyond."
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          names={["L'Oréal", "MAC Cosmetics", "Huda Beauty", "Dior", "NARS Cosmetics", "Gucci Beauty", "Anas Mehndi"]}
          title="Trusted by Top Brands"
          description="We partner with leading beauty brands to bring you the best in quality and innovation."
          textboxLayout="default"
          useInvertedBackground={true}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="gallery" data-section="gallery">
        <ProductCardThree
          products={[
            { id: "gal-1", name: "Reception Area", price: "Luxury Space", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EEq09lLuwfFGluSxnUxhA4wFoH/uploaded-1779753950288-vn5c6abk.jpg", imageAlt: "Saloon reception area" },
            { id: "gal-2", name: "Styling Stations", price: "Modern Setup", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EEq09lLuwfFGluSxnUxhA4wFoH/uploaded-1779753950288-uhbitopm.jpg", imageAlt: "Saloon styling stations with mirrors" },
            { id: "gal-3", name: "Bridal Elegance", price: "Timeless Look", imageSrc: "http://img.b2bpic.net/free-photo/close-up-beautiful-female-upper-part-face-young-brunette-girl-hiding-her-nose-mouth-red-flowers-pretty-lady-with-bright-make-up-holding-roses-concept-cosmetics-advertising_132075-12480.jpg", imageAlt: "Beautiful bridal makeup" },
            { id: "gal-4", name: "Party Glam", price: "Vibrant Styles", imageSrc: "http://img.b2bpic.net/free-photo/fun-friends-portrait-with-decorations-face_23-2150749274.jpg", imageAlt: "Glamorous party makeup and hair" },
            { id: "gal-5", name: "Festive Mehndi", price: "Intricate Art", imageSrc: "http://img.b2bpic.net/free-photo/hand-placing-gingerbread-christmas-decoration_23-2147715685.jpg", imageAlt: "Intricate Eid mehndi design on hands" },
            { id: "gal-6", name: "Rejuvenating Facial", price: "Skin Glow", imageSrc: "http://img.b2bpic.net/free-photo/futuristic-kitchen-interior-design_23-2151821282.jpg", imageAlt: "Relaxing facial treatment" }
          ]}
          gridVariant="bento-grid"
          animationType="blur-reveal"
          title="Our Artistry in Focus"
          description="Explore a selection of our finest work, showcasing the transformations we create for every client."
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          testimonials={[
            { id: "1", name: "Ayesha Khan", imageSrc: "http://img.b2bpic.net/free-photo/haha-so-funny-flirty-coquettish-attractive-caucasian-female-laughing-touching-face-feminine-seductio_1258-142812.jpg" },
            { id: "2", name: "Zara Ali", imageSrc: "http://img.b2bpic.net/free-photo/studio-portrait-blond-female-dressed-white-shirt-red-eyeglasses_613910-14657.jpg" },
            { id: "3", name: "Sana Butt", imageSrc: "http://img.b2bpic.net/free-photo/brunette-girl-casual-warm-sweater-clothes-gray-with-evening-makeup-colorful-lips_158538-10994.jpg" },
            { id: "4", name: "Maha Tariq", imageSrc: "http://img.b2bpic.net/free-photo/beautiful-girl-sitting-home-bed_1157-31051.jpg" },
            { id: "5", name: "Hina Fatima", imageSrc: "http://img.b2bpic.net/free-photo/modern-adult-caucasian-wavy-blonde-silk-pajamas-posing-balcony-with-glass-champagne-warm-day_197531-31176.jpg" }
          ]}
          cardTitle="Absolutely thrilled with my Eid look! BJ Saloon always delivers perfection."
          cardTag="Happy Customers"
          cardAnimation="slide-up"
          useInvertedBackground={true}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardEleven
          metrics={[
            { id: "m1", value: "5 Stars", title: "Customer Satisfaction", description: "Consistently delivering exceptional service and results that delight our clients.", imageSrc: "http://img.b2bpic.net/free-photo/attractive-fashionable-model-with-luxury-coiffure-beautiful-makeup-smiling-camera-hairdresser-salon-with-glass-champagne_197531-3676.jpg", imageAlt: "Five star rating" },
            { id: "m2", value: "10+ Years", title: "Experience & Expertise", description: "A decade of mastering the art of beauty, offering unparalleled skill and knowledge.", imageSrc: "http://img.b2bpic.net/free-vector/organic-flat-about-me-illustration_23-2148899138.jpg", imageAlt: "Experience icon" },
            { id: "m3", value: "1000s+", title: "Happy Clients", description: "Proud to have transformed and delighted thousands of clients with our bespoke beauty services.", imageSrc: "http://img.b2bpic.net/free-photo/labor-union-members-working-together_23-2150969884.jpg", imageAlt: "Happy client icon" }
          ]}
          animationType="slide-up"
          title="Our Commitment to Excellence"
          description="Numbers speak louder than words. Discover why BJ Saloon is Lahore's preferred choice for beauty."
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Get in Touch"
          title="Book Your Eid Transformation"
          description="Ready for an exquisite experience? Contact us today to schedule your Eid special appointment. Phone: 03360093234"
          buttons={[
            { text: "Book Now for Eid", href: "https://wa.me/923360093234?text=Hello%2C%20I%27d%20like%20to%20book%20an%20Eid%20special%20appointment!" }
          ]}
          background={{"variant":"glowing-orb"}}
          useInvertedBackground={true}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoSrc="http://img.b2bpic.net/free-vector/vip-background-design_1115-732.jpg"
          logoAlt="BJ Saloon Lahore Logo"
          columns={[
            { items: [{ label: "Bridal Makeup", href: "#services" }, { label: "Party Makeup", href: "#services" }, { label: "Hair Styling", href: "#services" }, { label: "Facial", href: "#services" }, { label: "Mehndi", href: "#services" }] },
            { items: [{ label: "Why Choose Us", href: "#services" }, { label: "Our Gallery", href: "#gallery" }, { label: "Testimonials", href: "#testimonials" }] },
            { items: [{ label: "WhatsApp: 03360093234", href: "https://wa.me/923360093234" }, { label: "Location: Lahore, Pakistan", href: "#contact" }] }
          ]}
          logoText="BJ Saloon Lahore"
          useInvertedBackground={false}
        />
      </div>
    </ThemeProvider>
  );
}
