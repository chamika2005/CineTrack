import React from 'react';
import { StyleSheet, Pressable, View } from 'react-native';
import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { useRouter } from 'expo-router';
import { Movie } from '../types/movie';
import { ThemedText } from './themed-text';
import { Colors, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface MovieCardProps {
  movie: Movie;
  variant?: 'grid' | 'carousel';
}

export function MovieCard({ movie, variant = 'grid' }: MovieCardProps) {
  const router = useRouter();
  const theme = useTheme();
  const releaseYear = movie.releaseDate ? movie.releaseDate.split('-')[0] : 'N/A';

  const handlePress = () => {
    router.push(`/movie/${movie.id}`);
  };

  const isCarousel = variant === 'carousel';

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.card,
        isCarousel ? styles.carouselCard : styles.gridCard,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: movie.posterPath }}
          style={styles.poster}
          contentFit="cover"
          transition={200}
        />
        <View style={[styles.ratingBadge, { backgroundColor: 'rgba(0, 0, 0, 0.75)' }]}>
          <SymbolView
            name={{ ios: 'star.fill', android: 'star', web: 'star' } as any}
            size={12}
            tintColor="#FFD700"
          />
          <ThemedText style={styles.ratingText}>{movie.voteAverage}</ThemedText>
        </View>
      </View>
      <View style={styles.info}>
        <ThemedText numberOfLines={1} type="smallBold" style={styles.title}>
          {movie.title}
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary" style={styles.year}>
          {releaseYear}
        </ThemedText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Spacing.three,
    overflow: 'hidden',
    marginBottom: Spacing.three,
  },
  gridCard: {
    width: '47%', // responsive two-column grid layout
  },
  carouselCard: {
    width: 140,
    marginRight: Spacing.three,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 2 / 3,
    borderRadius: Spacing.three,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#1E1E22',
  },
  poster: {
    width: '100%',
    height: '100%',
  },
  ratingBadge: {
    position: 'absolute',
    top: Spacing.one + Spacing.half,
    right: Spacing.one + Spacing.half,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
    borderRadius: Spacing.two,
    gap: 4,
  },
  ratingText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '700',
  },
  info: {
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.half,
  },
  title: {
    fontSize: 14,
    marginTop: 2,
  },
  year: {
    fontSize: 12,
    marginTop: 1,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
});
