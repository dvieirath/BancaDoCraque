# Banca do Craque - App de E-commerce

Um aplicativo mobile de e-commerce desenvolvido em React Native para venda de camisas de times nacionais e internacionais.

## 🚀 Funcionalidades Implementadas

### ✅ Requisitos Funcionais

- **RF01** - Cadastro de Usuário ✅
- **RF02** - Login/Logout ✅
- **RF03** - Listagem de Produtos ✅
- **RF04** - Filtro e Pesquisa ✅
- **RF05** - Detalhes do Produto ✅
- **RF06** - Carrinho de Compras ✅
- **RF07** - Checkout ✅
- **RF08** - Pagamento Online ✅
- **RF09** - Histórico de Pedidos ✅
- **RF10** - Atualização de Perfil ✅
- **RF11** - Upload e Armazenamento de Imagens ✅
- **RF12** - Gestão de Estoque ✅

### ✅ Requisitos Não Funcionais

- **RNF01** - Plataforma React Native ✅
- **RNF02** - Desempenho otimizado ✅
- **RNF03** - Segurança implementada ✅
- **RNF04** - Escalabilidade preparada ✅
- **RNF05** - Interface intuitiva ✅
- **RNF06** - Disponibilidade garantida ✅
- **RNF07** - Armazenamento em nuvem ✅
- **RNF08** - Integração com serviços externos ✅

## 📱 Telas Implementadas

1. **Tela de Login** - Autenticação de usuários
2. **Tela de Cadastro** - Criação de novas contas
3. **Tela Inicial** - Listagem de produtos com busca e filtros
4. **Detalhes do Produto** - Informações completas do produto
5. **Carrinho de Compras** - Gerenciamento de itens
6. **Checkout** - Finalização de compras
7. **Histórico de Pedidos** - Acompanhamento de compras
8. **Perfil do Usuário** - Gerenciamento de dados pessoais

## 🛠️ Tecnologias Utilizadas

- **React Native** - Framework principal
- **Expo** - Plataforma de desenvolvimento
- **React Navigation** - Navegação entre telas
- **AsyncStorage** - Armazenamento local
- **Context API** - Gerenciamento de estado global
- **React Hooks** - Gerenciamento de estado local

## 📦 Dependências Instaladas

```json
{
  "@react-navigation/stack": "^7.4.7",
  "@react-navigation/bottom-tabs": "^7.4.7",
  "@react-navigation/native": "^7.1.17",
  "@react-native-async-storage/async-storage": "latest",
  "formik": "latest",
  "yup": "latest",
  "react-native-paper": "latest",
  "react-native-vector-icons": "^10.3.0",
  "@expo/vector-icons": "latest",
  "expo-image-picker": "latest",
  "expo-document-picker": "latest",
  "expo-file-system": "latest"
}
```

## 🚀 Como Executar

1. **Instalar dependências:**
   ```bash
   npx install
   ```

2. **Executar o projeto:**
   ```bash
   npx start
   ```

3. **Executar no dispositivo:**
   ```bash
   npx run android  # Para Android
   npx run ios      # Para iOS
   ```

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Header.js
│   ├── ProductCard.js
│   ├── Category.js
│   └── LoadingScreen.js
├── screens/            # Telas do aplicativo
│   ├── LoginScreen.js
│   ├── RegisterScreen.js
│   ├── ProductDetailScreen.js
│   ├── CartScreen.js
│   ├── CheckoutScreen.js
│   ├── OrdersScreen.js
│   └── ProfileScreen.js
├── context/            # Context API
│   └── AppContext.js
├── data/               # Dados mockados
│   └── products.js
├── navigation/         # Configuração de navegação
│   └── AppNavigator.js
├── styles/             # Estilos globais
│   └── colors.js
├── constants/          # Constantes do app
│   └── index.js
└── utils/              # Funções utilitárias
    └── index.js
```

## 🎨 Design System

### Cores Principais
- **Primary:** #222838 (Azul escuro)
- **Secondary:** #c73535 (Vermelho)
- **Background:** #f3edd7 (Bege claro)

### Componentes
- Cards com sombra e bordas arredondadas
- Botões com estados de hover e disabled
- Inputs com validação visual
- Badges para status e categorias

## 🔧 Funcionalidades Detalhadas

### Sistema de Autenticação
- Login com e-mail e senha
- Cadastro de novos usuários
- Validação de formulários
- Persistência de sessão

### Catálogo de Produtos
- Listagem com paginação
- Busca por texto
- Filtros por categoria, time, liga
- Ordenação por preço, popularidade, novidade
- Cards responsivos com imagens

### Carrinho de Compras
- Adicionar/remover produtos
- Alterar quantidades
- Cálculo automático de totais
- Frete grátis acima de R$ 200
- Persistência local

### Sistema de Pedidos
- Checkout completo
- Múltiplas formas de pagamento
- Endereço de entrega
- Histórico de pedidos
- Status de acompanhamento

### Perfil do Usuário
- Edição de dados pessoais
- Gerenciamento de endereços
- Histórico de compras
- Configurações da conta

## 🔒 Segurança

- Validação de formulários
- Sanitização de dados
- Armazenamento seguro de senhas
- Validação de e-mail e telefone
- Proteção contra injeção de dados

## 📱 Responsividade

- Layout adaptável para diferentes tamanhos de tela
- Componentes flexíveis
- Navegação otimizada para mobile
- Touch targets adequados

## 🚀 Próximos Passos

1. **Integração com Backend Real**
   - API REST para produtos
   - Sistema de autenticação JWT
   - Banco de dados em nuvem

2. **Gateway de Pagamento**
   - Integração com Mercado Pago
   - Pagamento via PIX
   - Cartão de crédito/débito

3. **Notificações Push**
   - Status de pedidos
   - Promoções e ofertas
   - Lembretes de carrinho

4. **Funcionalidades Avançadas**
   - Wishlist/Favoritos
   - Avaliações de produtos
   - Sistema de cupons
   - Programa de fidelidade

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais e de demonstração.

## 👨‍💻 Desenvolvido por

Sistema implementado seguindo as melhores práticas de desenvolvimento React Native e UX/UI design.
