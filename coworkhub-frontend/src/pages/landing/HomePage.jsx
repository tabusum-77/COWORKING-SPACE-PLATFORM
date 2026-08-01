import React from 'react';
import Layout from '../../components/layout/Layout';
import HeroSection from '../../components/landing/HeroSection';
import StatsSection from '../../components/landing/StatsSection';
import CategoriesSection from '../../components/landing/CategoriesSection';
import FeaturedWorkspaces from '../../components/landing/FeaturedWorkspaces';
import GallerySection from '../../components/landing/GallerySection';
import TestimonialsSection from '../../components/landing/TestimonialsSection';
import PricingSection from '../../components/landing/PricingSection';
import FaqSection from '../../components/landing/FaqSection';
import NewsletterSection from '../../components/landing/NewsletterSection';

export default function HomePage() {
  return (
    <Layout>
      <HeroSection />
      <StatsSection />
      <CategoriesSection />
      <FeaturedWorkspaces />
      <GallerySection />
      <TestimonialsSection />
      <PricingSection />
      <FaqSection />
      <NewsletterSection />
    </Layout>
  );
}
