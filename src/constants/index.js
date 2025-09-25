// Configurações do aplicativo
export const APP_CONFIG = {
  name: 'Banca do Craque',
  version: '1.0.0',
  description: 'Loja de camisas de times nacionais e internacionais',
};

// Configurações de pagamento
export const PAYMENT_CONFIG = {
  methods: ['credit', 'pix'],
  freeShippingThreshold: 200,
  defaultShippingCost: 15,
};

// Configurações de validação
export const VALIDATION_RULES = {
  password: {
    minLength: 6,
  },
  email: {
    regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  phone: {
    regex: /^\(\d{2}\)\s\d{4,5}-\d{4}$/,
  },
  zipCode: {
    regex: /^\d{5}-?\d{3}$/,
  },
};

// Status de pedidos
export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
};

// Configurações de armazenamento
export const STORAGE_KEYS = {
  USER: 'user',
  CART: 'cart',
  ORDERS: 'orders',
  FAVORITES: 'favorites',
};

// URLs e endpoints (para futuras integrações)
export const API_CONFIG = {
  baseURL: 'https://api.bancadocraque.com',
  endpoints: {
    auth: '/auth',
    products: '/products',
    orders: '/orders',
    users: '/users',
  },
};

// Configurações de notificações
export const NOTIFICATION_CONFIG = {
  orderStatus: {
    enabled: true,
    channels: ['email', 'push'],
  },
  promotions: {
    enabled: true,
    channels: ['push'],
  },
};

// Configurações de cache
export const CACHE_CONFIG = {
  products: {
    ttl: 300000, // 5 minutos
  },
  user: {
    ttl: 600000, // 10 minutos
  },
};

// Configurações de analytics
export const ANALYTICS_CONFIG = {
  enabled: true,
  events: {
    productView: 'product_view',
    addToCart: 'add_to_cart',
    purchase: 'purchase',
    search: 'search',
  },
};
