import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { FontSize, Spacing } from '../../constants/spacing';
import { Review } from '../../types/product';
import StarRating from './StarRating';

interface ReviewListProps {
  reviews: Review[];
}

const ReviewItem: React.FC<{ review: Review }> = ({ review }) => {
  const { colors } = useTheme();

  const date = new Date(review.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <View style={[styles.card, { backgroundColor: colors.surface }]}>
      <View style={styles.header}>
        <Text style={[styles.name, { color: colors.text }]}>{review.reviewerName}</Text>
        <StarRating rating={review.rating} />
      </View>
      <Text style={[styles.comment, { color: colors.textSecondary }]}>{review.comment}</Text>
      <Text style={[styles.date, { color: colors.textSecondary }]}>{date}</Text>
    </View>
  );
};

const ReviewList: React.FC<ReviewListProps> = ({ reviews }) => {
  const { colors } = useTheme();

  return (
    <View>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>Reviews ({reviews.length})</Text>
      {reviews.map((review, i) => (
        <ReviewItem key={i} review={review} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    marginBottom: Spacing.sm,
  },
  card: {
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    gap: 6,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: FontSize.sm,
    fontWeight: '700',
  },
  comment: {
    fontSize: FontSize.sm,
    lineHeight: 20,
  },
  date: {
    fontSize: FontSize.xs,
  },
});

export default ReviewList;
