import {

    FiSmartphone, FiMonitor, FiHeadphones, FiMusic,

    FiCamera, FiHome, FiPackage

} from 'react-icons/fi';


 

// Detect product type from name + description and return matching icon & simplified name

const detectProduct = (name = '', description = '', category = '') => {

  const text = `${name} ${description} ${category}`.toLowerCase();

  if (text.includes('laptop') || text.includes('notebook')) {

    return { simpleName: 'Laptop', icon: FiMonitor, color: '#6366f1' };

  }

  if (text.includes('phone') || text.includes('smart phone') || text.includes('smartphone')) {

    return { simpleName: 'Phone', icon: FiSmartphone, color: '#0ea5e9' };

  }

  if (text.includes('headphone') || text.includes('earphone') || text.includes('earbuds')) {

    return { simpleName: 'Headphones', icon: FiHeadphones, color: '#ec4899' };

  }

  if (text.includes('music') || text.includes('speaker')) {

    return { simpleName: 'Music Player', icon: FiMusic, color: '#f59e0b' };

  }

  if (text.includes('camera')) {

    return { simpleName: 'Camera', icon: FiCamera, color: '#14b8a6' };

  }

  if (text.includes('tv') || text.includes('television') || text.includes('monitor') || text.includes('display')) {

    return { simpleName: 'TV', icon: FiMonitor, color: '#8b5cf6' };

  }

  if (text.includes('curtain') || text.includes('bedding') || text.includes('decor') || text.includes('sheet')) {

    return { simpleName: name, icon: FiHome, color: '#a855f7' };

  }

  // Fallback

  return { simpleName: name, icon: FiPackage, color: '#64748b' };

};


 

// Get simplified name based on product details

export const getSimpleName = (product) => {

  if (!product) return 'Product';

  // Accept either a full product object or just a name string

  if (typeof product === 'string') return product;

  const { simpleName } = detectProduct(product.name, product.description, product.category);

  return simpleName;

};


 

// // Get icon component based on product details

export const getProductIconInfo = (product) => {

  if (!product) return { icon: FiPackage, color: '#64748b' };

  const name = typeof product === 'object' ? product.name : product;

  const desc = typeof product === 'object' ? product.description : '';

  const cat = typeof product === 'object' ? product.category : '';

  return detectProduct(name, desc, cat);

};


 

export const ProductIcon = ({ product, size = 48, className = '' }) => {

  const { icon: Icon, color } = getProductIconInfo(product);

  return (

    <div

      className={`product-icon-wrapper ${className}`}

      style={{

        background: `linear-gradient(135deg, ${color}15, ${color}25)`,

        border: `2px solid ${color}30`,

        borderRadius: '16px',

        display: 'flex',

        alignItems: 'center',

        justifyContent: 'center',

        width: '100%',

        height: '100%',

        minHeight: size * 2.5,

      }}

    >

      <Icon size={size} style={{ color }} />

    </div>

  );

};


 

export const ProductIconSmall = ({ product, size = 32 }) => {

  const { icon: Icon, color } = getProductIconInfo(product);

  return (

    <div

      style={{

        background: `linear-gradient(135deg, ${color}15, ${color}25)`,

        border: `2px solid ${color}30`,

        borderRadius: '12px',

        display: 'flex',

        alignItems: 'center',

        justifyContent: 'center',

        width: '80px',

        height: '80px',

        flexShrink: 0,

      }}

    >

      <Icon size={size} style={{ color }} />

    </div>

  );

};