import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../../hooks/useTheme';
import { FontSize, Spacing } from '../../constants/spacing';
import { ProductDetailScreenProps } from '../../navigation/types';
import { getProductById } from '../../api/endpoints';
import { Product } from '../../types/product';
import StarRating from '../../components/product/StarRating';
import ReviewList from '../../components/product/ReviewList';
import { formatCurrency } from '@utils/helpers';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const ProductDetailScreen: React.FC<ProductDetailScreenProps> = ({ route }) => {
  const { id } = route.params;
  const { colors } = useTheme();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getProductById(id)
      .then(setProduct)
      .catch(() => setError('Failed to load product.'))
      .finally(() => setIsLoading(false));
  }, [id]);

  if (isLoading) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error || !product) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <Ionicons name="alert-circle-outline" size={48} color={colors.error} />
        <Text style={[styles.errorText, { color: colors.error }]}>
          {error ?? 'Product not found.'}
        </Text>
      </View>
    );
  }

  const stockColor =
    product.stock > 5 ? colors.success : product.stock > 0 ? colors.warning : colors.error;

  return (
    <ScrollView style={{ backgroundColor: colors.background }} showsVerticalScrollIndicator={false}>
      <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
        {product.images.map((img, i) => (
          <Image
            key={i}
            source={{ uri: img }}
            style={[styles.carouselImage, { width: SCREEN_WIDTH }]}
            resizeMode="cover"
          />
        ))}
      </ScrollView>

      <View style={styles.content}>
        <View style={styles.rowSpaced}>
          <Text style={[styles.category, { color: colors.primary }]}>{product.category}</Text>
          <View style={[styles.statusBadge, { backgroundColor: stockColor + '20' }]}>
            <Text style={[styles.statusText, { color: stockColor }]}>
              {product.availabilityStatus}
            </Text>
          </View>
        </View>

        <Text style={[styles.title, { color: colors.text }]}>{product.title}</Text>

        {product.brand ? (
          <Text style={[styles.brand, { color: colors.textSecondary }]}>{product.brand}</Text>
        ) : null}

        <View style={styles.ratingRow}>
          <StarRating rating={product.rating} size={14} />
        </View>

        <View style={styles.priceRow}>
          <Text style={[styles.price, { color: colors.text }]}>
            {formatCurrency(product.price, 'USD')}
          </Text>
          {product.discountPercentage > 0 && (
            <>
              <View style={[styles.discountBadge, { backgroundColor: colors.error }]}>
                <Text style={styles.discountText}>-{product.discountPercentage}%</Text>
              </View>
            </>
          )}
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Description</Text>
        <Text style={[styles.description, { color: colors.textSecondary }]}>
          {product.description}
        </Text>

        <View style={styles.tagsRow}>
          {product.tags.map((tag) => (
            <View key={tag} style={[styles.tag, { backgroundColor: colors.primary + '18' }]}>
              <Text style={[styles.tagText, { color: colors.primary }]}>{tag}</Text>
            </View>
          ))}
        </View>
        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <ReviewList reviews={product.reviews} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
  },
  errorText: {
    fontSize: FontSize.md,
    textAlign: 'center',
  },
  carouselImage: {
    height: 280,
  },
  content: {
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  rowSpaced: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    fontSize: FontSize.sm,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: 4,
  },
  statusText: {
    fontSize: FontSize.xs,
    fontWeight: '600',
  },
  title: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    marginTop: Spacing.xs,
    lineHeight: 26,
  },
  brand: {
    fontSize: FontSize.sm,
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginTop: Spacing.xs,
  },
  ratingValue: {
    fontSize: FontSize.sm,
    fontWeight: '700',
  },
  reviewCount: {
    fontSize: FontSize.sm,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  price: {
    fontSize: FontSize.xxl,
    fontWeight: '800',
  },
  originalPrice: {
    fontSize: FontSize.md,
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  discountText: {
    fontSize: FontSize.xs,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  divider: {
    height: 1,
    marginVertical: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    marginBottom: Spacing.sm,
  },
  description: {
    fontSize: FontSize.md,
    lineHeight: 22,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    marginTop: Spacing.sm,
  },
  tag: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: 4,
  },
  tagText: {
    fontSize: FontSize.xs,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    paddingVertical: 6,
  },
  infoLabel: {
    fontSize: FontSize.sm,
    width: 80,
  },
  infoValue: {
    fontSize: FontSize.sm,
    flex: 1,
    fontWeight: '500',
  },
});

export default ProductDetailScreen;
