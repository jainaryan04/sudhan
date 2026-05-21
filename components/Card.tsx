import { ReactNode } from 'react';
import { cn } from '@/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'elevated' | 'outlined';
  onClick?: () => void;
}

export function Card({ children, className, variant = 'elevated', onClick }: CardProps) {
  const variantClasses = {
    default: 'bg-white border border-gray-200',
    elevated: 'bg-white shadow-lg hover:shadow-xl transition-shadow',
    outlined: 'bg-white border-2 border-gray-200 hover:border-orange-300 transition-colors',
  };

  return (
    <div
      className={cn('rounded-lg overflow-hidden', variantClasses[variant], className)}
      onClick={onClick}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </div>
  );
}

interface ProductCardProps {
  image: string;
  title: string;
  description: string;
  onClick?: () => void;
  className?: string;
}

export function ProductCard({ image, title, description, onClick, className }: ProductCardProps) {
  return (
    <Card
      variant="outlined"
      className={cn('cursor-pointer overflow-hidden group', className)}
      onClick={onClick}
    >
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 line-clamp-2 mb-2">{title}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">{description}</p>
      </div>
    </Card>
  );
}

interface CategoryCardProps {
  image: string;
  title: string;
  description: string;
  onClick?: () => void;
  className?: string;
}

export function CategoryCard({
  image,
  title,
  description,
  onClick,
  className,
}: CategoryCardProps) {
  return (
    <Card
      variant="outlined"
      className={cn('cursor-pointer overflow-hidden group', className)}
      onClick={onClick}
    >
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
      </div>
      <div className="p-6 text-center">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">{description}</p>
      </div>
    </Card>
  );
}
