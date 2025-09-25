// Funções utilitárias para o aplicativo

// Formatação de preços
export const formatPrice = (price) => {
  return `R$ ${price.toFixed(2).replace('.', ',')}`;
};

// Formatação de data
export const formatDate = (date, options = {}) => {
  const defaultOptions = {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  };
  
  return new Date(date).toLocaleDateString('pt-BR', {
    ...defaultOptions,
    ...options,
  });
};

// Formatação de data e hora
export const formatDateTime = (date) => {
  return new Date(date).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Validação de e-mail
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validação de senha
export const isValidPassword = (password) => {
  return password && password.length >= 6;
};

// Validação de telefone
export const isValidPhone = (phone) => {
  const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
  return phoneRegex.test(phone);
};

// Validação de CEP
export const isValidZipCode = (zipCode) => {
  const zipCodeRegex = /^\d{5}-?\d{3}$/;
  return zipCodeRegex.test(zipCode);
};

// Formatação de telefone
export const formatPhone = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 11) {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7)}`;
  } else if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 6)}-${cleaned.slice(6)}`;
  }
  return phone;
};

// Formatação de CEP
export const formatZipCode = (zipCode) => {
  const cleaned = zipCode.replace(/\D/g, '');
  if (cleaned.length === 8) {
    return `${cleaned.slice(0, 5)}-${cleaned.slice(5)}`;
  }
  return zipCode;
};

// Formatação de número do cartão
export const formatCardNumber = (text) => {
  const cleaned = text.replace(/\s/g, '');
  const formatted = cleaned.replace(/(.{4})/g, '$1 ').trim();
  return formatted.slice(0, 19); // Limita a 16 dígitos + 3 espaços
};

// Formatação de data de vencimento do cartão
export const formatExpiryDate = (text) => {
  const cleaned = text.replace(/\D/g, '');
  if (cleaned.length >= 2) {
    return cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4);
  }
  return cleaned;
};

// Geração de ID único
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Debounce para otimizar buscas
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Capitalização de texto
export const capitalize = (text) => {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

// Truncar texto
export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};

// Calcular desconto percentual
export const calculateDiscountPercentage = (originalPrice, currentPrice) => {
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
};

// Calcular total do carrinho
export const calculateCartTotal = (cart, shippingCost = 0) => {
  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  return subtotal + shippingCost;
};

// Verificar se o frete é grátis
export const isFreeShipping = (subtotal, threshold = 200) => {
  return subtotal >= threshold;
};

// Gerar estrelas de avaliação
export const generateStars = (rating) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const emptyStars = 5 - Math.ceil(rating);

  let stars = '';
  for (let i = 0; i < fullStars; i++) {
    stars += '⭐';
  }
  if (hasHalfStar) {
    stars += '✨';
  }
  for (let i = 0; i < emptyStars; i++) {
    stars += '☆';
  }

  return stars;
};

// Limpar dados sensíveis
export const sanitizeData = (data) => {
  const sanitized = { ...data };
  
  // Remover dados sensíveis se necessário
  if (sanitized.password) {
    delete sanitized.password;
  }
  
  return sanitized;
};

// Verificar se é o primeiro acesso
export const isFirstTimeUser = (user) => {
  return !user || !user.lastLogin;
};

// Formatação de status de pedido
export const getOrderStatusText = (status) => {
  const statusMap = {
    pending: 'Pendente',
    processing: 'Processando',
    shipped: 'Enviado',
    delivered: 'Entregue',
    cancelled: 'Cancelado',
  };
  return statusMap[status] || status;
};

// Cores para status de pedido
export const getOrderStatusColor = (status) => {
  const colorMap = {
    pending: '#FFA500',
    processing: '#2196F3',
    shipped: '#4CAF50',
    delivered: '#4CAF50',
    cancelled: '#F44336',
  };
  return colorMap[status] || '#666';
};
