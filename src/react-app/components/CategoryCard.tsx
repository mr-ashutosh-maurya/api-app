import { 
  ShoppingCart, 
  Quote, 
  Users, 
  Cloud, 
  DollarSign, 
  Newspaper,
  LucideIcon
} from 'lucide-react';
import { ApiCategory } from '@/shared/types';

interface CategoryCardProps {
  category: ApiCategory;
  onClick: () => void;
}

const iconMap: { [key: string]: LucideIcon } = {
  ShoppingCart,
  Quote,
  Users,
  Cloud,
  DollarSign,
  Newspaper,
};

export default function CategoryCard({ category, onClick }: CategoryCardProps) {
  const Icon = iconMap[category.icon || 'Users'] || Users;
  const color = category.color || '#3B82F6';

  return (
    <div
      onClick={onClick}
      className="group relative overflow-hidden rounded-xl bg-white border border-gray-200 hover:border-gray-300 transition-all duration-300 cursor-pointer hover:shadow-lg hover:-translate-y-1"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="relative p-6">
        <div 
          className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 shadow-sm"
          style={{ backgroundColor: `${color}15`, color }}
        >
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
          {category.name}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          {category.description}
        </p>
      </div>
      <div 
        className="absolute bottom-0 left-0 right-0 h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
        style={{ backgroundColor: color }}
      />
    </div>
  );
}
