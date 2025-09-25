import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { useApp } from '../context/AppContext'

const Header = ({ navigation }) => {
  const { cart } = useApp();
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <View style={styles.container}>
      <View style={styles.appIconContainer}>
        <Image
          source={require("../assets/appIcon.png")}
          style={styles.appIcon}
          onError={() => console.log('Erro ao carregar appIcon')}
          onLoad={() => console.log('appIcon carregado com sucesso')}
        />
        <View style={styles.iconFallback}>
          <Text style={styles.fallbackText}>BC</Text>
        </View>
      </View>
      
      <View style={styles.rightContainer}>
        <TouchableOpacity 
          style={styles.cartButton}
          onPress={() => navigation?.navigate('Cart')}
        >
          <Text style={styles.cartIcon}>🛒</Text>
          {cartItemCount > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cartItemCount}</Text>
            </View>
          )}
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.profileButton}
          onPress={() => navigation?.navigate('Profile')}
        >
          <Image
            source={require("../assets/images.jpeg")}
            style={styles.dp}
          />
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  appIconContainer: {
    backgroundColor: "#f3edd7",
    height: 44,
    width: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    position: 'relative',
  },
  appIcon: {
    height: 48,
    width: 48,
    borderRadius: 24,
    zIndex: 2,
  },
  iconFallback: {
    position: 'absolute',
    height: 44,
    width: 44,
    borderRadius: 22,
    backgroundColor: '#222838',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  fallbackText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartButton: {
    position: 'relative',
    marginRight: 15,
    padding: 8,
  },
  cartIcon: {
    fontSize: 24,
  },
  cartBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#FF6B6B',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  profileButton: {
    padding: 2,
  },
  dp: {
    height: 40,
    width: 40,
    borderRadius: 20,
  }
})