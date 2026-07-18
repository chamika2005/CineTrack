import React, { useState } from 'react';
import {
  StyleSheet,
  ScrollView,
  View,
  ActivityIndicator,
  FlatList,
  Pressable,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MovieCard } from '@/components/MovieCard';
import { useTrendingMovies, usePopularMovies } from '@/hooks/use-movies';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const GENRES = ['All', 'Action', 'Sci-Fi', 'Adventure', 'Drama', 'Crime', 'Animation', 'Comedy'];

export default function HomeScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { movies: trending, loading: loadingTrending, error: errorTrending } = useTrendingMovies();
  const { movies: popular, loading: loadingPopular, error: errorPopular } = usePopularMovies();
  const [selectedGenre, setSelectedGenre] = useState('All');

  // Filter popular movies by genre if they have genres defined
  const filteredPopular = popular.filter((movie) => {
    if (selectedGenre === 'All') return true;
    return movie.genres?.includes(selectedGenre);
  });

  const featuredMovie = trending[0];

  const isLoading = loadingTrending || loadingPopular;
  const hasError = errorTrending || errorPopular;

  const handleRetry = () => {
    // Both hooks have auto-refetch, but we could trigger reload if we exported it
    router.replace('/');
  };

  if (isLoading && trending.length === 0) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.text} />
        <ThemedText style={styles.loadingText} themeColor="textSecondary">
          Curating your dashboard...
        </ThemedText>
      </ThemedView>
    );
  }

  if (hasError && trending.length === 0) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <SymbolView
          name={{ ios: 'exclamationmark.triangle', android: 'warning', web: 'warning' } as any}
          size={48}
          tintColor={theme.textSecondary}
        />
        <ThemedText type="subtitle" style={styles.errorText}>
          Unable to connect
        </ThemedText>
        <Pressable
          onPress={handleRetry}
          style={({ pressed }) => [
            styles.retryButton,
            { backgroundColor: theme.text },
            pressed && styles.pressed,
          ]}
        >
          <ThemedText style={{ color: theme.background, fontWeight: '600' }}>
            Retry Connection
          </ThemedText>
        </Pressable>
      </ThemedView>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <SafeAreaView edges={['top']} style={styles.header}>
        <View style={styles.headerRow}>
          <View>
            <ThemedText type="small" themeColor="textSecondary">
              HELLO THERE 👋
            </ThemedText>
            <ThemedText type="subtitle" style={styles.brandTitle}>
              Cine<ThemedText type="subtitle" style={styles.brandAccent}>Track</ThemedText>
            </ThemedText>
          </View>
          <Pressable 
            onPress={() => router.push('/explore')} 
            style={({ pressed }) => [
              styles.iconButton, 
              { backgroundColor: theme.backgroundElement },
              pressed && styles.pressed
            ]}
          >
            <SymbolView
              name={{ ios: 'magnifyingglass', android: 'search', web: 'search' } as any}
              size={20}
              tintColor={theme.text}
            />
          </Pressable>
        </View>
      </SafeAreaView>

      {/* Featured Banner Hero */}
      {featuredMovie && (
        <Pressable
          onPress={() => router.push(`/movie/${featuredMovie.id}`)}
          style={({ pressed }) => [styles.heroContainer, pressed && styles.pressed]}
        >
          <Image
            source={{ uri: featuredMovie.backdropPath }}
            style={styles.heroImage}
            contentFit="cover"
            transition={300}
          />
          <View style={styles.heroOverlay}>
            <View style={styles.featuredBadge}>
              <ThemedText style={styles.featuredBadgeText}>FEATURED</ThemedText>
            </View>
            <ThemedText type="title" style={styles.heroTitle} numberOfLines={2}>
              {featuredMovie.title}
            </ThemedText>
            <ThemedText type="small" style={styles.heroOverview} numberOfLines={2}>
              {featuredMovie.overview}
            </ThemedText>
          </View>
        </Pressable>
      )}

      {/* Trending Horizontal Slider */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Trending Now
          </ThemedText>
          <SymbolView
            name={{ ios: 'flame.fill', android: 'trending_up', web: 'trending_up' } as any}
            size={16}
            tintColor="#FF4500"
          />
        </View>
        <FlatList
          data={trending}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => <MovieCard movie={item} variant="carousel" />}
          contentContainerStyle={styles.trendingList}
        />
      </View>

      {/* Genre Filter Pills */}
      <View style={styles.genreSection}>
        <FlatList
          data={GENRES}
          keyExtractor={(item) => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => {
            const isSelected = selectedGenre === item;
            return (
              <Pressable
                onPress={() => setSelectedGenre(item)}
                style={[
                  styles.genrePill,
                  {
                    backgroundColor: isSelected ? theme.text : theme.backgroundElement,
                  },
                ]}
              >
                <ThemedText
                  type="smallBold"
                  style={{
                    color: isSelected ? theme.background : theme.textSecondary,
                  }}
                >
                  {item}
                </ThemedText>
              </Pressable>
            );
          }}
          contentContainerStyle={styles.genreList}
        />
      </View>

      {/* Popular Movies Grid */}
      <View style={[styles.section, styles.gridSection]}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Popular Discoveries
        </ThemedText>
        {filteredPopular.length === 0 ? (
          <View style={styles.emptyGridState}>
            <ThemedText themeColor="textSecondary">
              No movies match the '{selectedGenre}' filter.
            </ThemedText>
          </View>
        ) : (
          <View style={styles.movieGrid}>
            {filteredPopular.map((movie) => (
              <MovieCard key={movie.id} movie={movie} variant="grid" />
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: BottomTabInset + Spacing.six,
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    width: '100%',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.three,
  },
  loadingText: {
    fontSize: 16,
  },
  errorText: {
    marginTop: Spacing.two,
    fontSize: 18,
  },
  retryButton: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.four,
    marginTop: Spacing.two,
  },
  header: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandTitle: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  brandAccent: {
    color: '#007AFF', // elegant standard blue accent
    fontWeight: '800',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroContainer: {
    height: 220,
    marginHorizontal: Spacing.four,
    borderRadius: Spacing.four,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: Spacing.five,
    backgroundColor: '#1E1E22',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'flex-end',
    padding: Spacing.four,
  },
  featuredBadge: {
    backgroundColor: '#007AFF',
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.two,
    paddingVertical: 3,
    borderRadius: Spacing.one,
    marginBottom: Spacing.two,
  },
  featuredBadgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '800',
    marginBottom: Spacing.one,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  heroOverview: {
    color: '#E0E1E6',
    fontSize: 13,
    lineHeight: 18,
  },
  section: {
    marginBottom: Spacing.five,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    gap: Spacing.two,
    marginBottom: Spacing.three,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  trendingList: {
    paddingLeft: Spacing.four,
    paddingRight: Spacing.one,
  },
  genreSection: {
    marginBottom: Spacing.four,
  },
  genreList: {
    paddingLeft: Spacing.four,
    paddingRight: Spacing.two,
  },
  genrePill: {
    paddingHorizontal: Spacing.three + Spacing.half,
    paddingVertical: Spacing.one + Spacing.half,
    borderRadius: Spacing.four,
    marginRight: Spacing.two,
  },
  gridSection: {
    paddingHorizontal: Spacing.four,
  },
  movieGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  emptyGridState: {
    paddingVertical: Spacing.six,
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.95,
  },
});
