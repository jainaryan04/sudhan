import { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Zap,
  Shield,
  CheckCircle2,
  Building2,
  Bolt,
  Settings2,
  Flame,
  Cpu,
  Droplets,
  Anchor,
  Wrench,
  PhoneCall,
  LayoutGrid,
} from 'lucide-react';
import { Button } from '@/components';
import CategoriesSection from '@/components/CategoriesSection';

export const metadata: Metadata = {
  title: 'Sudhan Industries - Premium Industrial Products',
  description:
    'Explore premium industrial products and manufacturing solutions from Sudhan Industries. High-quality materials for construction and manufacturing sectors.',
};

const brands = [
  { name: 'Kajaria', icon: Building2, featured: false },
  { name: 'Paras', icon: Bolt, featured: false },
  { name: 'Asian Paints', icon: Settings2, featured: false },
  { name: 'Swell', icon: Wrench, featured: false },
  { name: 'Johnson', icon: Flame, featured: false },
  { name: 'Nirali NG', icon: Settings2, featured: false },
  { name: 'Kerovit', icon: Flame, featured: false },
];

const stats = [
  { value: '25+', label: 'Years of expertise' },
  { value: '5,000+', label: 'Business partners' },
  { value: 'ISO', label: 'Certified mfg.' },
];

const features = [
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'Industry-leading quality standards and certifications across every product line.',
  },
  {
    icon: Zap,
    title: 'Fast Delivery',
    description: 'Streamlined logistics ensuring quick, reliable delivery to your location.',
  },
  {
    icon: Shield,
    title: 'Guaranteed Support',
    description: '24/7 customer support and dedicated technical assistance at every step.',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden bg-[#0a0f1a] pb-0 pt-20 md:pt-6">
        {/* Background grid */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.025) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        {/* Glow orbs */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-[420px] w-[420px] rounded-full bg-orange-600/[0.15] blur-[80px]" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 h-[300px] w-[300px] rounded-full bg-blue-700/[0.08] blur-[80px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            {/* Left — copy */}
            <div className="space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-2.5 rounded-full border border-orange-500/30 bg-orange-500/[0.08] px-4 py-2">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400 shadow-[0_0_6px_#fb923c]" />
                <span className="text-xs font-semibold uppercase tracking-widest text-orange-400">
                  Trusted since 2000
                </span>
              </div>

              <h1 className="text-5xl font-bold leading-[1.08] tracking-tight text-slate-50 md:text-6xl">
                Industrial
                <br />
                Excellence{' '}
                <span className="bg-gradient-to-r from-orange-400 to-orange-500 bg-clip-text text-transparent">
                  Delivered
                </span>
              </h1>

              <p className="max-w-md text-lg leading-relaxed text-slate-400">
                Premium materials and manufacturing solutions trusted by thousands of businesses
                across construction, infrastructure, and industrial sectors.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/categories">
                  <Button
                    size="lg"
                    className="gap-2 bg-orange-500 text-white hover:bg-orange-600 focus-visible:ring-orange-400"
                  >
                    <LayoutGrid size={17} />
                    Explore Products
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    variant="outline"
                    size="lg"
                    className="gap-2 border-white/20 text-slate-300 hover:border-white/30 hover:bg-white/[0.06]"
                  >
                    <PhoneCall size={17} />
                    Contact Sales
                  </Button>
                </Link>
              </div>

              {/* Stats row */}
              <div className="flex gap-8 border-t border-white/[0.07] pt-8">
                {stats.map((s) => (
                  <div key={s.label}>
                    <p className="text-2xl font-bold text-slate-50">{s.value}</p>
                    <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — image card */}
            <div className="relative hidden lg:block">
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/[0.08]">
                <img
                  src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=700&h=700&fit=crop"
                  alt="Industrial manufacturing facility"
                  className="h-full w-full object-cover brightness-[.82] saturate-110 transition-transform duration-500 hover:scale-[1.03]"
                />
                {/* Image overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1a]/70 via-transparent to-transparent" />

                {/* Corner tag */}
                {/* <div className="absolute right-4 top-4 rounded-md border border-orange-500/30 bg-orange-500/[0.12] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-orange-400">
                  Premium
                </div> */}

                
              </div>
            </div>
          </div>

          {/* ── Brand Marquee ── */}
          <div className="relative mt-14 border-t border-white/[0.07] pb-4 pt-2">
            <p className="mb-5 text-center text-[11px] font-medium uppercase tracking-[.12em] text-slate-500">
              Authorized distributor for leading brands
            </p>

            <div className="relative overflow-hidden">
              {/* Fade masks */}
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0a0f1a] to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0a0f1a] to-transparent" />

              {/* Scrolling track — duplicate array for seamless loop */}
              <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
                {[...Array(2)].map((_, gi) => (
                  <div key={gi} className="flex gap-3">
                    {brands.map((brand) => {
                      const Icon = brand.icon;
                      return (
                        <div
                          key={brand.name + gi}
                          className={[
                            'flex min-w-[148px] cursor-default items-center justify-center gap-2.5 whitespace-nowrap rounded-lg border px-5 py-2.5 text-[13px] font-semibold transition-colors',
                            brand.featured
                              ? 'border-orange-500/25 bg-orange-500/[0.05] text-slate-300 hover:bg-orange-500/[0.09]'
                              : 'border-white/[0.07] bg-white/[0.04] text-slate-400 hover:border-white/[0.13] hover:bg-white/[0.07]',
                          ].join(' ')}
                        >
                          {/* <Icon
                            size={15}
                            className={brand.featured ? 'text-orange-500' : 'text-slate-500'}
                            aria-hidden
                          /> */}
                          {brand.name}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── About Section ── */}
      <section id="about" className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-orange-600">
                Who we are
              </p>
              <h2 className="mb-6 text-3xl font-bold text-gray-900 md:text-4xl">
                About Sudhan Industries
              </h2>
              <p className="mb-4 text-lg leading-relaxed text-gray-600">
                With over 25 years of experience in the industrial sector, Sudhan Industries has
                established itself as a trusted provider of premium materials and solutions.
              </p>
              <p className="mb-8 text-lg leading-relaxed text-gray-600">
                We specialize in manufacturing and distributing high-quality industrial products
                used across construction, manufacturing, and infrastructure sectors nationwide.
              </p>
              <div className="space-y-3">
                {['ISO Certified Manufacturing', 'Global Supply Chain', 'Expert Team'].map(
                  (item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="shrink-0 text-orange-600" size={18} />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ),
                )}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square overflow-hidden rounded-xl bg-gradient-to-br from-orange-400 to-orange-600">
                <img
                  src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=600&fit=crop"
                  alt="Manufacturing facility"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Categories Preview ── */}
      <CategoriesSection />

      {/* ── Why Choose Us ── */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-orange-600">
              Our promise
            </p>
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">Why Choose Us</h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Trusted by thousands of businesses for quality, reliability, and excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-xl border border-gray-100 p-8 text-center shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="mb-5 flex justify-center">
                    <div className="rounded-full bg-orange-100 p-3.5">
                      <Icon className="text-orange-600" size={28} />
                    </div>
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-gray-900">{feature.title}</h3>
                  <p className="leading-relaxed text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Partners Showcase ── */}
      <section className="bg-gray-50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-orange-600">
              Our network
            </p>
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Trusted Partnerships
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Partnering with leading industry brands and manufacturers
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {brands.slice(0, 8).map((brand) => {
              const Icon = brand.icon;
              return (
                <div
                  key={brand.name}
                  className="flex items-center justify-center gap-3 rounded-lg bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  {/* <Icon size={18} className="shrink-0 text-slate-400" aria-hidden /> */}
                  <span className="font-semibold text-gray-600">{brand.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Contact CTA ── */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-800 py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            Ready to Partner With Us?
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-gray-300">
            Get in touch with our team to discuss your requirements and find the perfect solutions
            for your business.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/contact">
              <Button
                size="lg"
                className="gap-2 bg-orange-500 text-white hover:bg-orange-600"
              >
                Contact Us Now
                <ArrowRight size={18} />
              </Button>
            </Link>
            <Link href="/categories">
              <Button
                variant="outline"
                size="lg"
                className="gap-2 border-white/25 text-white hover:border-white/40 hover:bg-white/[0.06]"
              >
                Browse Products
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}