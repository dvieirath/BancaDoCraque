import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AppContext = createContext();

// Estado inicial
const initialState = {
  user: null,
  isAuthenticated: false,
  cart: [],
  products: [],
  orders: [],
  loading: false,
  error: null,
};

// Reducer para gerenciar o estado
const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        loading: false,
        error: null,
      };
    
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        cart: [],
        orders: [],
        loading: false,
        error: null,
      };
    
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload };
    
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }],
      };
    
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload),
      };
    
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };
    
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    
    case 'ADD_ORDER':
      return {
        ...state,
        orders: [action.payload, ...state.orders],
        cart: [],
      };
    
    case 'UPDATE_USER':
      return {
        ...state,
        user: { ...state.user, ...action.payload },
      };
    
    default:
      return state;
  }
};

// Provider do contexto
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Carregar dados salvos ao inicializar
  useEffect(() => {
    loadStoredData();
  }, []);

  // Salvar dados no AsyncStorage
  const saveToStorage = async (key, data) => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error('Erro ao salvar dados:', error);
    }
  };

  // Carregar dados do AsyncStorage
  const loadFromStorage = async (key) => {
    try {
      const data = await AsyncStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      return null;
    }
  };

  // Carregar dados salvos
  const loadStoredData = async () => {
    try {
      const [user, cart, orders] = await Promise.all([
        loadFromStorage('user'),
        loadFromStorage('cart'),
        loadFromStorage('orders'),
      ]);

      if (user) {
        dispatch({ type: 'LOGIN_SUCCESS', payload: user });
      }
      if (cart) {
        dispatch({ type: 'SET_CART', payload: cart });
      }
      if (orders) {
        dispatch({ type: 'SET_ORDERS', payload: orders });
      }
    } catch (error) {
      console.error('Erro ao carregar dados salvos:', error);
    }
  };

  // Funções de autenticação
  const login = async (email, password) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      // Simulação de login - em produção, fazer chamada para API
      const user = { id: 1, name: 'Usuário', email, password };
      dispatch({ type: 'LOGIN_SUCCESS', payload: user });
      await saveToStorage('user', user);
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Erro ao fazer login' });
    }
  };

  const register = async (name, email, password) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      // Simulação de cadastro - em produção, fazer chamada para API
      const user = { id: Date.now(), name, email, password };
      dispatch({ type: 'LOGIN_SUCCESS', payload: user });
      await saveToStorage('user', user);
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Erro ao criar conta' });
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.multiRemove(['user', 'cart']);
      dispatch({ type: 'LOGOUT' });
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  // Funções do carrinho
  const addToCart = async (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
    await saveToStorage('cart', state.cart);
  };

  const removeFromCart = async (productId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
    await saveToStorage('cart', state.cart);
  };

  const updateCartQuantity = async (productId, quantity) => {
    if (quantity <= 0) {
      await removeFromCart(productId);
    } else {
      dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { id: productId, quantity } });
      await saveToStorage('cart', state.cart);
    }
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
    AsyncStorage.removeItem('cart');
  };

  // Funções de produtos
  const setProducts = (products) => {
    dispatch({ type: 'SET_PRODUCTS', payload: products });
  };

  // Funções de pedidos
  const addOrder = async (order) => {
    const newOrder = {
      ...order,
      id: Date.now(),
      date: new Date().toISOString(),
      status: 'pending',
    };
    dispatch({ type: 'ADD_ORDER', payload: newOrder });
    await saveToStorage('orders', [newOrder, ...state.orders]);
  };

  // Funções de usuário
  const updateUser = async (userData) => {
    const updatedUser = { ...state.user, ...userData };
    dispatch({ type: 'UPDATE_USER', payload: userData });
    await saveToStorage('user', updatedUser);
  };

  const value = {
    ...state,
    login,
    register,
    logout,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    setProducts,
    addOrder,
    updateUser,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// Hook para usar o contexto
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp deve ser usado dentro de AppProvider');
  }
  return context;
};

export default AppContext;
