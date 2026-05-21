import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Award, Zap, Shield, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components';
import CategoriesSection from '@/components/CategoriesSection';

export const metadata: Metadata = {
  title: 'Sudhan Industries - Premium Industrial Products',
  description:
    'Explore premium industrial products and manufacturing solutions from Sudhan Industries. High-quality materials for construction and manufacturing sectors.',
};

export default function Home() {
  const features = [
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Industry-leading quality standards and certifications',
    },
    {
      icon: Zap,
      title: 'Fast Delivery',
      description: 'Quick and reliable delivery to your location',
    },
    {
      icon: Shield,
      title: 'Guaranteed Support',
      description: '24/7 customer support and technical assistance',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                Industrial Excellence Delivered
              </h1>
              <p className="text-xl text-gray-300">
                Premium industrial products and manufacturing solutions trusted by thousands of
                businesses nationwide.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/categories">
                  <Button className="gap-2" size="lg">
                    Explore Products
                    <ArrowRight size={20} />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" size="lg" className="text-white border-white hover:bg-white/10">
                    Contact Sales
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="aspect-square rounded-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=600&fit=crop"
                  alt="Industrial products"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                About Sudhan Industries
              </h2>
              <p className="text-gray-600 text-lg mb-4">
                With over 20 years of experience in the industrial sector, Sudhan Industries has
                established itself as a trusted provider of premium materials and solutions.
              </p>
              <p className="text-gray-600 text-lg mb-6">
                We specialize in manufacturing and distributing high-quality industrial products
                used across construction, manufacturing, and infrastructure sectors.
              </p>
              <div className="space-y-3">
                {['ISO Certified Manufacturing', 'Global Supply Chain', 'Expert Team'].map(
                  (item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="text-orange-600 flex-shrink-0" size={20} />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-lg overflow-hidden bg-gradient-to-br from-orange-400 to-orange-600">
                <img
                  src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=600&fit=crop"
                  alt="Manufacturing facility"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Preview - Dynamic from API */}
      <CategoriesSection />

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Trusted by thousands of businesses for quality, reliability, and excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 rounded-full bg-orange-100">
                      <Icon className="text-orange-600" size={32} />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brands/Distributors Showcase */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Trusted Partnerships
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Partnering with leading industry brands and manufacturers
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Partner 1', 'Partner 2', 'Partner 3', 'Partner 4'].map((partner) => (
              <div
                key={partner}
                className="flex items-center justify-center p-6 rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="text-gray-500 font-semibold">{partner}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Partner With Us?
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Get in touch with our team to discuss your requirements and find the perfect solutions
            for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="gap-2" size="lg">
                Contact Us Now
                <ArrowRight size={20} />
              </Button>
            </Link>
            <Link href="/categories">
              <Button variant="outline" size="lg" className="text-white border-white hover:bg-white/10">
                Browse Products
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
