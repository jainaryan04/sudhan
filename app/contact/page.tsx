'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useSubmitContact } from '@/hooks';
import { Button, Breadcrumb } from '@/components';
import ErrorBoundary from '@/components/ErrorBoundary';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().regex(/^[0-9\s\-\+\(\)]+$/, 'Invalid phone number'),
  company: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  return (
    <ErrorBoundary>
      <ContactPageContent />
    </ErrorBoundary>
  );
}

function ContactPageContent() {
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const mutation = useSubmitContact();
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    try {
      await mutation.mutateAsync(data);
      setSubmitSuccess(true);
      reset();
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  const contactInfo = [
    {
    icon: Phone,
    title: 'Phone',
    value: ['+91 8552006666', '+91 8552003300'],
  },
    {
      icon: Mail,
      title: 'Email',
      value: 'sudhanpolymers@gmail.com',
      href: 'mailto:sudhanpolymers@gmail.com',
    },
    {
      icon: MapPin,
      title: 'Address',
      value: [
      'Showroom 1: D-94, MIDC Area, Near Gopal Dal Mill, Jalgaon',
      'Showroom 2: Plot No. 77, Chincholi Shivar, Opposite Buldhana Urban Warehouse, Near Jalgaon Airport, Jalgaon-Aurangabad Highway, Jalgaon',
    ],
      href: '#',
    },
  ];

  return (
    <div className="min-h-screen bg-white py-8 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Breadcrumb items={[{ label: 'Contact Us' }]} />
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Get In Touch</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have a question or ready to partner with us? We'd love to hear from you. Send us a
            message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Info Cards */}
          {contactInfo.map((info) => {
            const Icon = info.icon;
            return (
              <a
                key={info.title}
                href={info.href}
                className="p-6 rounded-lg border border-gray-200 hover:shadow-lg hover:border-orange-300 transition-all group"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-full bg-orange-100 group-hover:bg-orange-600 transition-colors">
                    <Icon className="text-orange-600 group-hover:text-white transition-colors" size={24} />
                  </div>
                  <h3 className="font-semibold text-gray-900">{info.title}</h3>
                </div>
                <div className="text-gray-600 group-hover:text-orange-600 transition-colors">
  {Array.isArray(info.value) ? (
    info.value.map((item, index) => (
      <p key={index} className="mb-1">
        {item}
      </p>
    ))
  ) : (
    <p>{info.value}</p>
  )}
</div>
              </a>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>

            {submitSuccess && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-green-800 font-medium">
                  ✓ Thank you! Your message has been sent successfully. We'll be in touch soon.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-900 mb-2">
                  Full Name *
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  {...register('name')}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-transparent"
                />
                {errors.name && (
                  <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  {...register('email')}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-transparent"
                />
                {errors.email && (
                  <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-900 mb-2">
                  Phone Number *
                </label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  {...register('phone')}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-transparent"
                />
                {errors.phone && (
                  <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>
                )}
              </div>

              {/* Company */}
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-gray-900 mb-2">
                  Company Name
                </label>
                <input
                  id="company"
                  type="text"
                  placeholder="Your company"
                  {...register('company')}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-transparent"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-900 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  placeholder="Your message here..."
                  rows={5}
                  {...register('message')}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-transparent resize-none"
                />
                {errors.message && (
                  <p className="text-red-600 text-sm mt-1">{errors.message.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full gap-2"
                size="lg"
                isLoading={mutation.isPending}
              >
                <Send size={20} />
                Send Message
              </Button>
            </form>
          </div>

          {/* Map and Additional Info */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Location</h2>

            {/* Map Placeholder */}
            <div className="w-full h-96 rounded-lg overflow-hidden mb-6 bg-gray-100 flex items-center justify-center">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3725.328286639073!2d75.57822267549473!3d20.97947368946914!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd90f3c2db1aae5%3A0xb2d36b9e0e0dc3c0!2sSUDHAN%20POLYMERS%20-%20KAJARIA%20GALAXY!5e0!3m2!1sen!2sin!4v1779360667532!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Business Hours */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Business Hours</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Monday - Saturday:</span>
                  <span className="font-medium text-gray-900">9:00 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sunday:</span>
                  <span className="font-medium text-gray-900">Closed</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6">
              <h3 className="font-semibold text-gray-900 mb-4">Follow Us</h3>
              <div className="flex gap-4">
                {['LinkedIn', 'Facebook', 'Twitter', 'Instagram'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-12 h-12 rounded-full bg-orange-100 hover:bg-orange-600 text-orange-600 hover:text-white transition-all flex items-center justify-center font-medium"
                  >
                    {social.charAt(0)}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
