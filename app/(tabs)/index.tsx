import React from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import ParallaxScrollView from '@/components/parallax-scroll-view';

const PRODUCTS = [
  {
    id: '1',
    name: 'Nike Air Max',
    price: '120 $',
    image: require('@/assets/images/shoes1.jpg'),
  },
  {
    id: '2',
    name: 'Smart Watch',
    price: '80 $',
    image: require('@/assets/images/watch.jpg'),
  },
  {
    id: '3',
    name: 'Wireless Headphones',
    price: '60 $',
    image: require('@/assets/images/headphones.jpeg'),
  },
];

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#F8F8F8', dark: '#1D1D1D' }}
      headerImage={
        <Image
          source={require('@/assets/images/headphones.jpeg')}
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.container}>
        {/* 🏪 عنوان المتجر */}
        <View style={styles.header}>
          <ThemedText type="title" style={styles.shopTitle}>
            🛍️ MyShop
          </ThemedText>
          <ThemedText type="subtitle">Discover the best products</ThemedText>
        </View>

        {/* 🔍 شريط البحث */}
        <TextInput
          style={styles.searchInput}
          placeholder="Search products..."
          placeholderTextColor="#888"
        />

        {/* 🛒 قائمة المنتجات */}
        <FlatList
          data={PRODUCTS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.productCard}>
              <Image source={item.image} style={styles.productImage} />
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productPrice}>{item.price}</Text>
              <TouchableOpacity style={styles.addButton}>
                <Text style={styles.addButtonText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          )}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingVertical: 10 }}
        />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  header: {
    alignItems: 'center',
    marginBottom: 15,
  },
  shopTitle: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    fontSize: 16,
    marginBottom: 15,
    elevation: 2,
  },
  productCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 15,
    alignItems: 'center',
    width: 180,
    marginRight: 12,
    elevation: 3,
  },
  productImage: {
    width: 120,
    height: 120,
    borderRadius: 12,
    marginBottom: 10,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
  },
  productPrice: {
    fontSize: 14,
    color: '#007AFF',
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  headerImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
});
