import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useAuth} from '../../context/authContext';
import {colors, spacing, typography} from '../../constants/theme';

const {width} = Dimensions.get('window');
const CARD_WIDTH = (width - spacing.lg * 3) / 2;

const HomeScreen = () => {
  const {user} = useAuth();

  const categories = [
    {
      id: 1,
      title: 'Electronics',
      icon: '📱',
      color: '#E3F2FD',
    },
    {
      id: 2,
      title: 'Fashion',
      icon: '👗',
      color: '#F3E5F5',
    },
    {
      id: 3,
      title: 'Home & Living',
      icon: '🏠',
      color: '#E8F5E8',
    },
    {
      id: 4,
      title: 'Books',
      icon: '📚',
      color: '#FFF3E0',
    },
    {
      id: 5,
      title: 'Sports',
      icon: '⚽',
      color: '#FFEBEE',
    },
    {
      id: 6,
      title: 'Beauty',
      icon: '💄',
      color: '#FCE4EC',
    },
  ];

  const trendingSearches = [
    'iPhone 15',
    'Nike Shoes',
    'Gaming Laptop',
    'Coffee Maker',
    'Yoga Mat',
    'Bluetooth Earbuds',
  ];

  const handleCategoryPress = (category: any) => {
    console.log(`Navigate to ${category.title}`);
  };

  const handleSearchPress = (search: string) => {
    console.log(`Search for ${search}`);
  };

  const handleShopNowPress = () => {
    console.log('Navigate to shop');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.profileIcon}>
            <Text style={styles.profileText}>
              {user?.fullName?.[0]?.toUpperCase() || 'U'}
            </Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconButton}>
            <View style={styles.notificationBadge}>
              <Text style={styles.badgeText}>1</Text>
            </View>
            <Text style={styles.headerIcon}>🔔</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.headerIcon}>🤍</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <View style={styles.cartBadge}>
              <Text style={styles.badgeText}>3</Text>
            </View>
            <Text style={styles.headerIcon}>🛒</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.headerIcon}>👤</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.headerIcon}>☰</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search products..."
              placeholderTextColor={colors.textSecondary}
            />
          </View>
        </View>

        {/* Hero Banner */}
        <View style={styles.heroBannerContainer}>
          <LinearGradient
            colors={['#6B46C1', '#EC4899']}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 1}}
            style={styles.heroBanner}>
            <View style={styles.heroContent}>
              <Text style={styles.heroTitle}>Discover Amazing Products</Text>
              <Text style={styles.heroSubtitle}>
                Shop the latest trends with exclusive deals and fast delivery
              </Text>
              <TouchableOpacity
                style={styles.shopButton}
                onPress={handleShopNowPress}>
                <Text style={styles.shopButtonText}>Shop Now</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.heroDecoration}>
              <View style={styles.decorationCircle1} />
              <View style={styles.decorationCircle2} />
            </View>
          </LinearGradient>
        </View>

        {/* Shop by Category */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Shop by Category</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.categoriesGrid}>
            {categories.map(category => (
              <TouchableOpacity
                key={category.id}
                style={[styles.categoryCard, {backgroundColor: category.color}]}
                onPress={() => handleCategoryPress(category)}>
                <Text style={styles.categoryIcon}>{category.icon}</Text>
                <Text style={styles.categoryTitle}>{category.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Trending Searches */}
        <View style={styles.section}>
          <View style={styles.trendingHeader}>
            <Text style={styles.trendingIcon}>📈</Text>
            <Text style={styles.sectionTitle}>Trending Searches</Text>
          </View>

          <View style={styles.trendingContainer}>
            {trendingSearches.map((search, index) => (
              <TouchableOpacity
                key={index}
                style={styles.trendingTag}
                onPress={() => handleSearchPress(search)}>
                <Text style={styles.trendingText}>{search}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeText}>
            Welcome back, {user?.fullName || 'User'}! 👋
          </Text>
          <Text style={styles.welcomeSubtext}>
            Ready to discover something new today?
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerLeft: {
    flex: 1,
  },
  profileIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#6B46C1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  iconButton: {
    position: 'relative',
    padding: spacing.xs,
  },
  headerIcon: {
    fontSize: 20,
  },
  notificationBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#EF4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  cartBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#3B82F6',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  searchContainer: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  searchIcon: {
    fontSize: 16,
    marginRight: spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: typography.fontSize.medium,
    color: colors.textPrimary,
  },
  heroBannerContainer: {
    margin: spacing.md,
  },
  heroBanner: {
    borderRadius: 20,
    position: 'relative',
    padding: spacing.sm,
    height: 180,
  },
  heroContent: {
    flex: 1,
    zIndex: 2,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: spacing.sm,
    lineHeight: 30,
  },
  heroSubtitle: {
    fontSize: typography.fontSize.medium,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: spacing.lg,
    lineHeight: 20,
  },
  shopButton: {
    backgroundColor: 'white',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 25,
    alignSelf: 'flex-start',
  },
  shopButtonText: {
    color: '#6B46C1',
    fontSize: typography.fontSize.medium,
    fontWeight: '600',
  },
  heroDecoration: {
    position: 'absolute',
    right: -20,
    top: -20,
  },
  decorationCircle1: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    position: 'absolute',
  },
  decorationCircle2: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    position: 'absolute',
    top: 60,
    left: 40,
  },
  section: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: typography.fontSize.large,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  viewAllText: {
    fontSize: typography.fontSize.medium,
    color: '#6B46C1',
    fontWeight: '500',
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  categoryCard: {
    width: CARD_WIDTH,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  categoryIcon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  categoryTitle: {
    fontSize: typography.fontSize.small,
    fontWeight: '500',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  trendingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  trendingIcon: {
    fontSize: 20,
    marginRight: spacing.sm,
  },
  trendingContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  trendingTag: {
    backgroundColor: '#F8F9FA',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  trendingText: {
    fontSize: typography.fontSize.small,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  welcomeSection: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
    backgroundColor: '#F8F9FA',
    marginHorizontal: spacing.md,
    borderRadius: 16,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: typography.fontSize.large,
    fontWeight: '600',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  welcomeSubtext: {
    fontSize: typography.fontSize.medium,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});

export default HomeScreen;
