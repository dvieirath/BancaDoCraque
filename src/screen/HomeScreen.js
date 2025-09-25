import { StyleSheet, Text, View, TextInput, FlatList, TouchableOpacity, Alert } from "react-native";
import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import BackgroundPattern from "../components/BackgroundPattern";
import { FontAwesome } from '@expo/vector-icons';
import Category from "../components/Category";
import ProductCard from "../components/ProductCard";
import { useApp } from "../context/AppContext";
import { mockProducts, categories, filterProducts, sortProducts } from "../data/products";
import * as Font from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

const HomeScreen = ({ navigation }) => {
    const { setProducts, addToCart } = useApp();
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [sortBy, setSortBy] = useState("featured");
    const [filteredProducts, setFilteredProducts] = useState([]);

    useEffect(() => {
        setProducts(mockProducts);
        setFilteredProducts(mockProducts);
    }, []);

    useEffect(() => {
        let filtered = mockProducts;

        const filters = {
            category: selectedCategory,
            search: searchQuery,
        };
        filtered = filterProducts(filtered, filters);

        filtered = sortProducts(filtered, sortBy);

        setFilteredProducts(filtered);
    }, [selectedCategory, searchQuery, sortBy]);

    const handleProductPress = (product) => {
        navigation.navigate('ProductDetail', { product });
    };

    const handleAddToCart = (product) => {
        addToCart(product);
        Alert.alert('Sucesso', 'Produto adicionado ao carrinho!');
    };

    const ListHeader = () => (
        <>
            <Text style={styles.matchText}>Vista a história</Text>

            <View style={styles.searchContainer}>
                <View style={styles.inputContainer}>
                    <View style={styles.iconContainer}>
                        <FontAwesome name="search" size={20} color="#C0C0C0" />
                    </View>
                    <TextInput 
                        style={styles.textInput} 
                        placeholder="Buscar por time, produto..." 
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>
                <TouchableOpacity 
                    style={styles.filterButton}
                    onPress={() => Alert.alert('Filtros', 'Funcionalidade de filtros avançados em desenvolvimento')}
                >
                    <FontAwesome name="sliders" size={20} color="#FFFFFF" />
                </TouchableOpacity>
            </View>

            <View style={styles.categoriesContainer}>
                <FlatList
                    data={categories}
                    renderItem={({ item }) => (
                        <TouchableOpacity onPress={() => setSelectedCategory(item.id)}>
                            <Category
                                title={item.name}
                                isSelected={selectedCategory === item.id}
                            />
                        </TouchableOpacity>
                    )}
                    keyExtractor={(item) => item.id}
                    horizontal={true}
                    showsHorizontalScrollIndicator={false}
                />
            </View>

            <View style={styles.sortContainer}>
                <Text style={styles.sortLabel}>Ordenar por:</Text>
                <View style={styles.sortButtons}>
                    {[
                        { key: 'featured', label: 'Destaque' },
                        { key: 'price-low', label: 'Menor Preço' },
                        { key: 'price-high', label: 'Maior Preço' },
                        { key: 'newest', label: 'Mais Novos' },
                    ].map((option) => (
                        <TouchableOpacity
                            key={option.key}
                            style={[
                                styles.sortButton,
                                sortBy === option.key && styles.selectedSortButton,
                            ]}
                            onPress={() => setSortBy(option.key)}
                        >
                            <Text
                                style={[
                                    styles.sortButtonText,
                                    sortBy === option.key && styles.selectedSortButtonText,
                                ]}
                            >
                                {option.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            <View style={styles.resultsContainer}>
                <Text style={styles.resultsText}>
                    {filteredProducts.length} produto{filteredProducts.length !== 1 ? 's' : ''} encontrado{filteredProducts.length !== 1 ? 's' : ''}
                </Text>
            </View>
        </>
    );

    return (
        <BackgroundPattern showBanner={true}>
            <View style={styles.contentContainer}>
                <FlatList
                    data={filteredProducts}
                    renderItem={({ item }) => (
                        <ProductCard 
                            product={item}
                            onPress={() => handleProductPress(item)}
                            onAddToCart={() => handleAddToCart(item)}
                        />
                    )}
                    keyExtractor={(item) => item.id.toString()}
                    numColumns={2}
                    ListHeaderComponent={ListHeader}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.productsList}
                />
            </View>
        </BackgroundPattern>
    );
}

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    contentContainer: {
        flex: 1,
    },
    matchText: {
        fontSize: 30,
        color: "#000000",
        marginTop: 15,
        marginHorizontal: 70,
        fontWeight: 'bold',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 20,
        marginVertical: 20,
    },
    inputContainer: {
        backgroundColor: "#FFFFFF",
        height: 48,
        borderRadius: 12,
        alignItems: "center",
        flexDirection: "row",
        flex: 1,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    textInput: {
        flex: 1,
        height: '100%',
        fontSize: 16,
        paddingLeft: 10,
    },
    iconContainer: {
        marginHorizontal: 15,
    },
    filterButton: {
        backgroundColor: "#222838",
        height: 48,
        width: 48,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 10,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    categoriesContainer: {
        marginVertical: 10,
        paddingLeft: 20,
    },
    sortContainer: {
        marginHorizontal: 20,
        marginVertical: 15,
    },
    sortLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: "#000000",
        marginBottom: 10,
    },
    sortButtons: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    sortButton: {
        paddingHorizontal: 6,
        paddingVertical: 6,
        borderRadius: 10,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        marginRight: 8,
        marginBottom: 8,
    },
    selectedSortButton: {
        backgroundColor: "#222838",
        borderColor: "#222838",
    },
    sortButtonText: {
        fontSize: 8,
        color: '#666',
        fontWeight: '500',
    },
    selectedSortButtonText: {
        color: '#FFFFFF',
    },
    resultsContainer: {
        marginHorizontal: 20,
        marginBottom: 10,
    },
    resultsText: {
        fontSize: 14,
        color: '#666',
    },
    productsList: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
});