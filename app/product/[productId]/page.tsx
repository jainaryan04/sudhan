'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, MessageCircle, Download } from 'lucide-react';
import { useProduct, useRelatedProducts } from '@/hooks';
import { ProductDetailsSkeleton, ErrorMessage, Breadcrumb, ProductCard, Button } from '@/components';
import { cn, getWhatsAppLink, truncateText } from '@/utils';
import ErrorBoundary from '@/components/ErrorBoundary';
import ImageGallery from '@/components/ImageGallery';
import EnquiryForm from '@/components/EnquiryForm';

export default function ProductDetailsPage() {
  return (
    <ErrorBoundary>
      <ProductDetailsContent />
    </ErrorBoundary>
  );
}

function ProductDetailsContent() {
  const params = useParams();
  const router = useRouter();
  const productId = params.productId as string;

  const [showEnquiry, setShowEnquiry] = useState(false);
  const { data: product, isLoading, error } = useProduct(productId);
  const { data: relatedProducts } = useRelatedProducts(productId, 4);

  if (isLoading) {
    return (
      <div className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductDetailsSkeleton />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <ErrorMessage
        title="Failed to Load Product"
        message="We couldn't load the product details at this time. Please try again."
        onRetry={() => window.location.reload()}
      />
    );
  }

  if (!product) {
    return (
      <ErrorMessage
        title="Product Not Found"
        message="The product you're looking for doesn't exist or has been removed."
      />
    );
  }

  const whatsappLink = getWhatsAppLink(
    '+91 88799 02125',
    `Hi, I'm interested in learning more about ${product.name}`
  );

  return (
    <div className="min-h-screen bg-white py-8 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={() => router.back()}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft size={24} className="text-gray-600" />
            </button>
          </div>
          <Breadcrumb
            items={[
              { label: 'Categories', href: '/categories' },
              { label: 'Products', href: `/category/${product.categoryId}` },
              { label: product.name },
            ]}
          />
        </div>

        {/* Product Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Images */}
          <div className="lg:col-span-2">
            <ImageGallery images={product.images} productName={product.name} />
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {product.name}
              </h1>
              <p className="text-gray-600 text-lg">{product.description}</p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                onClick={() => setShowEnquiry(true)}
                className="w-full"
                size="lg"
              >
                Send Enquiry
              </Button>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <Button variant="secondary" className="w-full" size="lg">
                  <MessageCircle size={20} />
                  WhatsApp Us
                </Button>
              </a>
            </div>

            {/* Quick Info */}
            <div className="bg-orange-50 rounded-lg p-6 space-y-3">
              <h3 className="font-semibold text-gray-900">Product Information</h3>
              {product.specifications && (
                <div className="space-y-2 text-sm">
                  {Object.entries(product.specifications).slice(0, 3).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <span className="text-gray-600">{key}:</span>
                      <span className="font-medium text-gray-900">{String(value)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Specifications Table */}
        {product.specifications && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Specifications</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <tbody>
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <tr key={key} className="border-b border-gray-200">
                      <td className="py-3 px-4 text-gray-600 font-medium">{key}</td>
                      <td className="py-3 px-4 text-gray-900">{String(value)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Long Description */}
        {product.longDescription && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Description</h2>
            <p className="text-gray-600 text-lg leading-relaxed">{product.longDescription}</p>
          </div>
        )}

        {/* Downloads */}
        {product.downloadableFiles && product.downloadableFiles.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Downloads</h2>
            <div className="grid gap-4">
              {product.downloadableFiles.map((file, index) => (
                <a
                  key={`${file.url}-${index}`}
                  href={file.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-4 p-4 rounded-xl border border-gray-200 hover:border-orange-300 transition-colors"
                >
                  <div>
                    <p className="font-medium text-gray-900">{file.name}</p>
                    <p className="text-sm text-gray-500">Click to download</p>
                  </div>
                  <Download size={20} className="text-orange-600" />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Features */}
        {product.features && product.features.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Features</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-5 h-5 mt-1 rounded-full bg-orange-600 flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Applications */}
        {product.applications && product.applications.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Applications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.applications.map((app, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg border border-gray-200 hover:border-orange-300 transition-colors"
                >
                  <p className="text-gray-700">{app}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Products */}
        {relatedProducts && relatedProducts.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct.id}
                  image={relatedProduct.images[0] || 'https://via.placeholder.com/300'}
                  title={relatedProduct.name}
                  description={truncateText(relatedProduct.description, 60)}
                  onClick={() => {
                    router.push(`/product/${relatedProduct.id}`);
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Enquiry Modal */}
        {showEnquiry && (
          <EnquiryForm
            productId={productId}
            productName={product.name}
            onClose={() => setShowEnquiry(false)}
          />
        )}
      </div>
    </div>
  );
}
