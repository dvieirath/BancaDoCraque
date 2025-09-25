import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { Feather } from '@expo/vector-icons';

const ProductCard = ({ product, onPress, onAddToCart }) => {
    const [isLiked, setIsLiked] = useState(false);

    const formatPrice = (price) => {
        return `R$ ${price.toFixed(2).replace('.', ',')}`;
    };

    const handlePress = () => {
        if (onPress) {
            onPress(product);
        }
    };

    const handleAddToCart = () => {
        if (onAddToCart) {
            onAddToCart(product);
        }
    };

    return (
        <TouchableOpacity style={styles.container} onPress={handlePress}>
            <Image
                source={product.image}
                style={styles.coverImage}
            />
            
            <View style={styles.badges}>
                {product.isNew && (
                    <View style={[styles.badge, styles.newBadge]}>
                        <Text style={styles.badgeText}>NOVO</Text>
                    </View>
                )}
                {product.isFeatured && (
                    <View style={[styles.badge, styles.featuredBadge]}>
                        <Text style={styles.badgeText}>DESTAQUE</Text>
                    </View>
                )}
            </View>

            <View style={styles.content}>
                <Text style={styles.teamName}>{product.team}</Text>
                <Text style={styles.title} numberOfLines={2}>{product.name}</Text>
                
                <View style={styles.priceContainer}>
                    <Text style={styles.price}>{formatPrice(product.price)}</Text>
                    {product.originalPrice > product.price && (
                        <Text style={styles.originalPrice}>{formatPrice(product.originalPrice)}</Text>
                    )}
                </View>

                <View style={styles.ratingContainer}>
                    <Text style={styles.rating}>
                        {'⭐'.repeat(Math.floor(product.rating))}
                        {product.rating % 1 !== 0 ? '✨' : ''}
                        {'☆'.repeat(5 - Math.ceil(product.rating))}
                    </Text>
                    <Text style={styles.reviews}>({product.reviews})</Text>
                </View>
            </View>

            <TouchableOpacity
                onPress={() => setIsLiked(!isLiked)} 
                style={styles.likeContainer}
            >
                <Feather
                    name="heart"
                    size={20}
                    color={isLiked ? "#E55B5B" : "#A0A0A0"}
                />
            </TouchableOpacity>

            <TouchableOpacity
                onPress={handleAddToCart}
                style={styles.addToCartButton}
            >
                <Feather name="shopping-cart" size={16} color="#FFFFFF" />
            </TouchableOpacity>
        </TouchableOpacity>
    );
};

export default ProductCard;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        borderRadius: 15,
        margin: 8,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
        position: 'relative',
    },
    coverImage: {
        width: '100%',
        height: 180,
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
    },
    badges: {
        position: 'absolute',
        top: 10,
        left: 10,
        flexDirection: 'row',
    },
    badge: {
        paddingHorizontal: 6,
        paddingVertical: 3,
        borderRadius: 8,
        marginRight: 5,
    },
    newBadge: {
        backgroundColor: '#FF6B6B',
    },
    featuredBadge: {
        backgroundColor: '#4ECDC4',
    },
    badgeText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: 'bold',
    },
    content: {
        padding: 12,
    },
    teamName: {
        fontSize: 12,
        color: '#666',
        fontWeight: '500',
        marginBottom: 4,
    },
    title: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        marginBottom: 8,
        lineHeight: 18,
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
    },
    price: {
        fontSize: 13,
        fontWeight: 'bold',
        color: '#222838',
    },
    originalPrice: {
        fontSize: 12,
        color: "#999",
        textDecorationLine: 'line-through',
        marginLeft: 6,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rating: {
        fontSize: 9,
        marginRight: 4,
    },
    reviews: {
        fontSize: 10,
        color: '#666',
    },
    likeContainer: {
        height: 32,
        width: 32,
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 16,
        position: "absolute",
        top: 10,
        right: 10,
        elevation: 5,
    },
    addToCartButton: {
        position: 'absolute',
        bottom: 5,
        right: 10,
        backgroundColor: '#222838',
        height: 30,
        width: 30,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
    },
});