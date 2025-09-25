import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useApp } from '../context/AppContext';
import { colors } from '../styles/colors';

const CheckoutScreen = ({ navigation }) => {
  const { cart, user, addOrder, clearCart } = useApp();
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('credit');
  const [address, setAddress] = useState({
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: '',
    zipCode: '',
  });
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
  });

  const formatPrice = (price) => {
    return `R$ ${price.toFixed(2).replace('.', ',')}`;
  };

  const calculateSubtotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const shipping = subtotal > 200 ? 0 : 15;
    return subtotal + shipping;
  };

  const validateForm = () => {
    const requiredFields = ['street', 'number', 'neighborhood', 'city', 'state', 'zipCode'];
    
    for (const field of requiredFields) {
      if (!address[field].trim()) {
        Alert.alert('Erro', `Por favor, preencha o campo ${getFieldLabel(field)}`);
        return false;
      }
    }

    if (selectedPaymentMethod === 'credit') {
      const requiredPaymentFields = ['cardNumber', 'expiryDate', 'cvv', 'cardName'];
      for (const field of requiredPaymentFields) {
        if (!paymentData[field].trim()) {
          Alert.alert('Erro', `Por favor, preencha o campo ${getPaymentFieldLabel(field)}`);
          return false;
        }
      }
    }

    return true;
  };

  const getFieldLabel = (field) => {
    const labels = {
      street: 'Rua',
      number: 'Número',
      complement: 'Complemento',
      neighborhood: 'Bairro',
      city: 'Cidade',
      state: 'Estado',
      zipCode: 'CEP',
    };
    return labels[field] || field;
  };

  const getPaymentFieldLabel = (field) => {
    const labels = {
      cardNumber: 'Número do Cartão',
      expiryDate: 'Data de Vencimento',
      cvv: 'CVV',
      cardName: 'Nome no Cartão',
    };
    return labels[field] || field;
  };

  const handlePlaceOrder = async () => {
    if (!validateForm()) return;

    try {
      const order = {
        items: cart,
        address,
        paymentMethod: selectedPaymentMethod,
        paymentData: selectedPaymentMethod === 'credit' ? paymentData : null,
        subtotal: calculateSubtotal(),
        shipping: calculateSubtotal() > 200 ? 0 : 15,
        total: calculateTotal(),
        status: 'pending',
      };

      await addOrder(order);
      clearCart();
      
      Alert.alert(
        'Pedido Realizado!',
        'Seu pedido foi enviado com sucesso. Você receberá um e-mail de confirmação em breve.',
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('Orders'),
          },
        ]
      );
    } catch (error) {
      Alert.alert('Erro', 'Erro ao processar pedido. Tente novamente.');
    }
  };

  const formatCardNumber = (text) => {
    const cleaned = text.replace(/\s/g, '');
    const formatted = cleaned.replace(/(.{4})/g, '$1 ').trim();
    return formatted.slice(0, 19);  };

  const formatExpiryDate = (text) => {
    const cleaned = text.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4);
    }
    return cleaned;
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>← Voltar</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Checkout</Text>
        </View>

        {/* Endereço de Entrega */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Endereço de Entrega</Text>
          
          <View style={styles.inputRow}>
            <View style={[styles.inputContainer, { flex: 2 }]}>
              <Text style={styles.label}>Rua *</Text>
              <TextInput
                style={styles.input}
                value={address.street}
                onChangeText={(text) => setAddress({ ...address, street: text })}
                placeholder="Nome da rua"
              />
            </View>
            <View style={[styles.inputContainer, { flex: 1, marginLeft: 10 }]}>
              <Text style={styles.label}>Número *</Text>
              <TextInput
                style={styles.input}
                value={address.number}
                onChangeText={(text) => setAddress({ ...address, number: text })}
                placeholder="123"
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Complemento</Text>
            <TextInput
              style={styles.input}
              value={address.complement}
              onChangeText={(text) => setAddress({ ...address, complement: text })}
              placeholder="Apartamento, casa, etc."
            />
          </View>

          <View style={styles.inputRow}>
            <View style={[styles.inputContainer, { flex: 1 }]}>
              <Text style={styles.label}>Bairro *</Text>
              <TextInput
                style={styles.input}
                value={address.neighborhood}
                onChangeText={(text) => setAddress({ ...address, neighborhood: text })}
                placeholder="Nome do bairro"
              />
            </View>
            <View style={[styles.inputContainer, { flex: 1, marginLeft: 10 }]}>
              <Text style={styles.label}>CEP *</Text>
              <TextInput
                style={styles.input}
                value={address.zipCode}
                onChangeText={(text) => setAddress({ ...address, zipCode: text })}
                placeholder="00000-000"
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.inputRow}>
            <View style={[styles.inputContainer, { flex: 1 }]}>
              <Text style={styles.label}>Cidade *</Text>
              <TextInput
                style={styles.input}
                value={address.city}
                onChangeText={(text) => setAddress({ ...address, city: text })}
                placeholder="Nome da cidade"
              />
            </View>
            <View style={[styles.inputContainer, { flex: 1, marginLeft: 10 }]}>
              <Text style={styles.label}>Estado *</Text>
              <TextInput
                style={styles.input}
                value={address.state}
                onChangeText={(text) => setAddress({ ...address, state: text })}
                placeholder="UF"
                maxLength={2}
              />
            </View>
          </View>
        </View>

        {/* Método de Pagamento */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Método de Pagamento</Text>
          
          <TouchableOpacity
            style={[
              styles.paymentOption,
              selectedPaymentMethod === 'credit' && styles.selectedPaymentOption,
            ]}
            onPress={() => setSelectedPaymentMethod('credit')}
          >
            <Text style={styles.paymentOptionText}>💳 Cartão de Crédito</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.paymentOption,
              selectedPaymentMethod === 'pix' && styles.selectedPaymentOption,
            ]}
            onPress={() => setSelectedPaymentMethod('pix')}
          >
            <Text style={styles.paymentOptionText}>📱 PIX</Text>
          </TouchableOpacity>

          {selectedPaymentMethod === 'credit' && (
            <View style={styles.paymentForm}>
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Número do Cartão *</Text>
                <TextInput
                  style={styles.input}
                  value={paymentData.cardNumber}
                  onChangeText={(text) => setPaymentData({ ...paymentData, cardNumber: formatCardNumber(text) })}
                  placeholder="0000 0000 0000 0000"
                  keyboardType="numeric"
                  maxLength={19}
                />
              </View>

              <View style={styles.inputRow}>
                <View style={[styles.inputContainer, { flex: 1 }]}>
                  <Text style={styles.label}>Validade *</Text>
                  <TextInput
                    style={styles.input}
                    value={paymentData.expiryDate}
                    onChangeText={(text) => setPaymentData({ ...paymentData, expiryDate: formatExpiryDate(text) })}
                    placeholder="MM/AA"
                    keyboardType="numeric"
                    maxLength={5}
                  />
                </View>
                <View style={[styles.inputContainer, { flex: 1, marginLeft: 10 }]}>
                  <Text style={styles.label}>CVV *</Text>
                  <TextInput
                    style={styles.input}
                    value={paymentData.cvv}
                    onChangeText={(text) => setPaymentData({ ...paymentData, cvv: text })}
                    placeholder="000"
                    keyboardType="numeric"
                    maxLength={3}
                    secureTextEntry
                  />
                </View>
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Nome no Cartão *</Text>
                <TextInput
                  style={styles.input}
                  value={paymentData.cardName}
                  onChangeText={(text) => setPaymentData({ ...paymentData, cardName: text })}
                  placeholder="Nome como está no cartão"
                  autoCapitalize="words"
                />
              </View>
            </View>
          )}
        </View>

        {/* Resumo do Pedido */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Resumo do Pedido</Text>
          
          {cart.map((item) => (
            <View key={item.id} style={styles.orderItem}>
              <Text style={styles.orderItemName}>{item.name}</Text>
              <Text style={styles.orderItemDetails}>
                {item.quantity}x {formatPrice(item.price)}
              </Text>
            </View>
          ))}

          <View style={styles.orderSummary}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>{formatPrice(calculateSubtotal())}</Text>
            </View>
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Frete</Text>
              <Text style={styles.summaryValue}>
                {calculateSubtotal() > 200 ? 'Grátis' : formatPrice(15)}
              </Text>
            </View>
            
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{formatPrice(calculateTotal())}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Botão de Finalizar */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.placeOrderButton}
          onPress={handlePlaceOrder}
        >
          <Text style={styles.placeOrderButtonText}>
            Finalizar Pedido - {formatPrice(calculateTotal())}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    marginLeft: 15,
  },
  section: {
    backgroundColor: '#FFFFFF',
    marginVertical: 8,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: 'row',
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.primary,
    backgroundColor: '#FFFFFF',
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    marginBottom: 10,
  },
  selectedPaymentOption: {
    borderColor: colors.primary,
    backgroundColor: '#F0F8FF',
  },
  paymentOptionText: {
    fontSize: 16,
    color: colors.primary,
    marginLeft: 10,
  },
  paymentForm: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  orderItemName: {
    fontSize: 14,
    color: colors.primary,
    flex: 1,
  },
  orderItemDetails: {
    fontSize: 14,
    color: '#666',
  },
  orderSummary: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#666',
  },
  summaryValue: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '600',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingTop: 10,
    marginTop: 10,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  footer: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  placeOrderButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  placeOrderButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CheckoutScreen;
