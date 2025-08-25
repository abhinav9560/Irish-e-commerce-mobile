import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import {colors, spacing, typography} from '../../constants/theme';
import {SafeAreaView} from 'react-native-safe-area-context';

const {width} = Dimensions.get('window');
const CARD_WIDTH = (width - spacing.md * 3) / 2;

const BrowseScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('Featured');

  const products = [
    {
      id: 1,
      name: 'Nike Air Max 270',
      brand: 'Nike',
      price: 150,
      originalPrice: 180,
      discount: 17,
      rating: 4.7,
      reviews: 892,
      image: 'https://via.placeholder.com/200x150/FF4444/FFFFFF?text=Nike+Shoe',
      category: 'footwear',
    },
    {
      id: 2,
      name: 'Samsung 4K Smart TV 55"',
      brand: 'Samsung',
      price: 899,
      originalPrice: 1199,
      discount: 25,
      rating: 4.6,
      reviews: 543,
      image: 'https://via.placeholder.com/200x150/4A90E2/FFFFFF?text=Smart+TV',
      category: 'electronics',
    },
    {
      id: 3,
      name: 'Apple MacBook Pro',
      brand: 'Apple',
      price: 1999,
      originalPrice: 2299,
      discount: 13,
      rating: 4.8,
      reviews: 1205,
      image: 'https://via.placeholder.com/200x150/333333/FFFFFF?text=MacBook',
      category: 'electronics',
    },
    {
      id: 4,
      name: 'Adidas Ultraboost 22',
      brand: 'Adidas',
      price: 180,
      originalPrice: 200,
      discount: 10,
      rating: 4.5,
      reviews: 367,
      image: 'https://via.placeholder.com/200x150/000000/FFFFFF?text=Adidas',
      category: 'footwear',
    },
    {
      id: 5,
      name: 'Sony WH-1000XM4',
      brand: 'Sony',
      price: 299,
      originalPrice: 349,
      discount: 14,
      rating: 4.9,
      reviews: 2103,
      image:
        'https://via.placeholder.com/200x150/1976D2/FFFFFF?text=Headphones',
      category: 'electronics',
    },
    {
      id: 6,
      name: "Levi's 501 Jeans",
      brand: "Levi's",
      price: 89,
      originalPrice: 98,
      discount: 9,
      rating: 4.3,
      reviews: 756,
      image: 'https://via.placeholder.com/200x150/4CAF50/FFFFFF?text=Jeans',
      category: 'clothing',
    },
  ];

  const filters = [
    'Featured',
    'Price: Low to High',
    'Price: High to Low',
    'Rating',
    'New Arrivals',
  ];

  const filteredProducts = products.filter(
    product =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  type Product = {
    id: number;
    name: string;
    brand: string;
    price: number;
    originalPrice: number;
    discount: number;
    rating: number;
    reviews: number;
    image: string;
    category: string;
  };

  const ProductCard = ({product}: {product: Product}) => (
    <TouchableOpacity
      style={styles.productCard}
      onPress={() => console.log(`Viewing ${product.name}`)}>
      {product.discount > 0 && (
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>-{product.discount}%</Text>
        </View>
      )}

      <TouchableOpacity style={styles.favoriteButton}>
        <Text style={styles.favoriteIcon}>♡</Text>
      </TouchableOpacity>

      <Image source={{uri: product.image}} style={styles.productImage} />

      <View style={styles.productInfo}>
        <Text style={styles.brandName}>{product.brand}</Text>
        <Text style={styles.productName} numberOfLines={2}>
          {product.name}
        </Text>

        <View style={styles.ratingContainer}>
          <Text style={styles.starIcon}>★</Text>
          <Text style={styles.rating}>
            {product.rating} ({product.reviews})
          </Text>
        </View>

        <View style={styles.priceContainer}>
          <Text style={styles.currentPrice}>${product.price}</Text>
          {product.originalPrice > product.price && (
            <Text style={styles.originalPrice}>${product.originalPrice}</Text>
          )}
        </View>
      </View>

      <TouchableOpacity style={styles.addToCartButton}>
        <Text style={styles.cartIcon}>🛒</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchInputContainer}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search products..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor={colors.textSecondary}
            />
          </View>
        </View>

        {/* Filter Section */}
        <View style={styles.filterSection}>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterText}>{selectedFilter}</Text>
            <Text style={styles.dropdownIcon}>▼</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.sortButton}>
            <Text style={styles.sortIcon}>≡</Text>
          </TouchableOpacity>
        </View>

        {/* Results Count */}
        <View style={styles.resultsContainer}>
          <Text style={styles.resultsText}>
            Showing {Math.min(5, filteredProducts.length)} of{' '}
            {filteredProducts.length} products
          </Text>
          <TouchableOpacity style={styles.viewToggle}>
            <Text style={styles.viewToggleIcon}>≡</Text>
          </TouchableOpacity>
        </View>

        {/* Products Grid */}
        <ScrollView
          style={styles.productsContainer}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          <View style={styles.productsGrid}>
            {filteredProducts.slice(0, 5).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.md,
  },
  searchContainer: {
    marginBottom: spacing.md,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: spacing.sm,
    color: colors.textSecondary,
  },
  searchInput: {
    flex: 1,
    fontSize: typography.fontSize.medium,
    color: colors.textPrimary,
  },
  filterSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  filterButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
  },
  filterText: {
    fontSize: typography.fontSize.medium,
    color: colors.textPrimary,
  },
  dropdownIcon: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  sortButton: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sortIcon: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  resultsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  resultsText: {
    fontSize: typography.fontSize.small,
    color: colors.textSecondary,
  },
  viewToggle: {
    padding: 4,
  },
  viewToggleIcon: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  productsContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  productCard: {
    width: CARD_WIDTH,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: spacing.md,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    position: 'relative',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#FF4444',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    zIndex: 1,
  },
  discountText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 15,
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  favoriteIcon: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  productImage: {
    width: '100%',
    height: 120,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    backgroundColor: '#f0f0f0',
  },
  productInfo: {
    padding: spacing.sm,
    paddingBottom: spacing.xs,
  },
  brandName: {
    fontSize: typography.fontSize.small,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  productName: {
    fontSize: typography.fontSize.small,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 4,
    lineHeight: 16,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  starIcon: {
    color: '#FFD700',
    fontSize: 12,
    marginRight: 2,
  },
  rating: {
    fontSize: 10,
    color: colors.textSecondary,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currentPrice: {
    fontSize: typography.fontSize.medium,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginRight: spacing.xs,
  },
  originalPrice: {
    fontSize: typography.fontSize.small,
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  addToCartButton: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: colors.primary,
    borderRadius: 15,
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartIcon: {
    fontSize: 14,
    color: '#fff',
  },
});

export default BrowseScreen;
