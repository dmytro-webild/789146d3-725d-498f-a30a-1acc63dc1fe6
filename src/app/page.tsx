"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="medium"
        background="noise"
        cardStyle="outline"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Menu",
          id: "products",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="MINCHO"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      background={{
        variant: "gradient-bars",
      }}
      title="Mincho Flavors Live Here"
      description="Experience the ultimate fast food delivery. From crispy Zinger burgers to hot fresh Pizzas, we bring the best tastes straight to your doorstep."
      testimonials={[
        {
          name: "Ali Khan",
          handle: "@alikhan",
          testimonial: "The best Zinger in the city, absolutely delicious!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-redhead-woman-eating-some-street-food_23-2148952872.jpg",
        },
        {
          name: "Sara Ahmed",
          handle: "@saraahmed",
          testimonial: "Super fast delivery and the pizza was still hot.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/couple-enjoying-food-restaurant_23-2149269179.jpg",
        },
        {
          name: "Zaid",
          handle: "@zaid",
          testimonial: "The loaded fries are a must try!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-woman-eatingout-having-breakfast-talking-friend-table-looking-aside-with-cheerful-smile-sitting-near-mobile-phone-terrace_197531-30313.jpg",
        },
        {
          name: "Fatima",
          handle: "@fatima",
          testimonial: "Incredible flavors, consistent quality every time.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-enjoying-delicious-pizza_23-2149028534.jpg",
        },
        {
          name: "Omar",
          handle: "@omar",
          testimonial: "Best burger place in town, hands down.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/asian-woman-being-happy-after-buying-street-food_23-2148952838.jpg",
        },
      ]}
      buttons={[
        {
          text: "Order Now",
          href: "#products",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DzdCMnOATZUvaDRBAQWR5xpsel/uploaded-1779288925389-s8p0n6kw.png"
      imageAlt="Mincho Hero Food"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-man-eating-salmon-bowl_23-2150427598.jpg",
          alt: "Customer profile 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-woman-eating-pizza_23-2151231286.jpg",
          alt: "Customer profile 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-woman-eating-delicious-pizza_23-2150317082.jpg",
          alt: "Customer profile 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/fashionable-male-with-beard-appeasing-hunger-while-dining-alone-modern-restaurant-sunny-day-eating-meal-with-knife-fork_273609-1966.jpg",
          alt: "Customer profile 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/low-angle-friends-shaking-hands_23-2148395404.jpg",
          alt: "Customer profile 5",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "FRESH INGREDIENTS",
        },
        {
          type: "text",
          text: "FAST DELIVERY",
        },
        {
          type: "text",
          text: "DELICIOUS TASTE",
        },
        {
          type: "text",
          text: "ORDER NOW",
        },
        {
          type: "text",
          text: "BEST PRICES",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="About Mincho"
      buttons={[
        {
          text: "Contact Us",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Fire Play Burger",
          price: "249",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-vegetarian-burgers-cutting-board_23-2148784535.jpg",
        },
        {
          id: "p2",
          name: "Chicken Ranch Pizza",
          price: "499",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-pizza-with-halloween-ghosts_23-2148276229.jpg",
        },
        {
          id: "p3",
          name: "Loaded Cheese Fries",
          price: "399",
          imageSrc: "http://img.b2bpic.net/free-photo/french-fries-served-plate-table_1220-7853.jpg",
        },
        {
          id: "p4",
          name: "Club Sandwich",
          price: "399",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-ham-wrap-notebook_1147-9.jpg",
        },
        {
          id: "p5",
          name: "Triple Scoop Ice Cream",
          price: "209",
          imageSrc: "http://img.b2bpic.net/free-photo/ice-cream-with-mixed-fruit_1339-4929.jpg",
        },
        {
          id: "p6",
          name: "Special Lemon Mint Soda",
          price: "139",
          imageSrc: "http://img.b2bpic.net/free-photo/glass-freshly-squeezed-juice-fruits-wooden-cutting-board_169016-49151.jpg",
        },
      ]}
      title="Our Menu"
      description="Fresh, hot, and delivered fast."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Superfast Delivery",
          subtitle: "Straight to your door",
          category: "Service",
          value: "100%",
        },
        {
          id: "f2",
          title: "Fresh Ingredients",
          subtitle: "Quality is our promise",
          category: "Food",
          value: "100%",
        },
        {
          id: "f3",
          title: "Easy Payment",
          subtitle: "Fast and secure checkout",
          category: "Payment",
          value: "100%",
        },
      ]}
      title="Why Choose Mincho?"
      description="Fast food done right."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "pl1",
          badge: "Popular",
          price: "2499",
          subtitle: "Pack 1",
          features: [
            "Items for the whole family",
          ],
        },
        {
          id: "pl2",
          badge: "Value",
          price: "3399",
          subtitle: "Pack 2",
          features: [
            "More items, better savings",
          ],
        },
        {
          id: "pl3",
          badge: "Large",
          price: "4499",
          subtitle: "Pack 3",
          features: [
            "Maximum feast",
          ],
        },
      ]}
      title="Family Packs"
      description="Perfect for gatherings."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Ali",
          role: "Fan",
          company: "Karachi",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-young-woman-eating-fries_23-2150404776.jpg",
        },
        {
          id: "t2",
          name: "Sara",
          role: "Fan",
          company: "Karachi",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-adults-having-block-party_23-2149571486.jpg",
        },
        {
          id: "t3",
          name: "Zaid",
          role: "Fan",
          company: "Karachi",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-eating-fresh-cheese_23-2150267646.jpg",
        },
        {
          id: "t4",
          name: "Fatima",
          role: "Fan",
          company: "Karachi",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-cheerful-africanamerican-female-model-showing-okay-sign-winking-looking-satisfied-rec_1258-129397.jpg",
        },
        {
          id: "t5",
          name: "Omar",
          role: "Fan",
          company: "Karachi",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-friends-eating-salmon-bowls_23-2150427606.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "5k+",
          label: "Orders Delivered",
        },
        {
          value: "4.8",
          label: "Avg Rating",
        },
        {
          value: "24/7",
          label: "Support",
        },
      ]}
      title="Loved by Foodies"
      description="What our customers say."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Contact Us"
      description="Have questions? Reach out to us."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DzdCMnOATZUvaDRBAQWR5xpsel/uploaded-1779288925390-zs7zh9gv.png"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Navigate",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "Menu",
              href: "#products",
            },
          ],
        },
        {
          title: "Social",
          items: [
            {
              label: "Instagram",
              href: "https://instagram.com",
            },
            {
              label: "Facebook",
              href: "https://facebook.com",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Mincho.pk"
      bottomRightText="UAN: 0307-2155595"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
