import React, { useState } from 'react';
import { StyleSheet, View, ActivityIndicator, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { SearchBar } from '@/components/SearchBar';
import { MovieCard } from '@/components/MovieCard';
import { EmptyState } from '@/components/EmptyState';
import { useSearchMovies } from '@/hooks/use-movies';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function SearchScreen() {
  const theme = useTheme();
  const [query, setQuery] = useState('');
  const { movies, loading, error } = useSearchMovies(query);

  const showSearchPrompt = query.trim().length === 0;
  const showNoResults = !loading && query.trim().length > 0 && movies.length === 0;
  const showResults = !loading && movies.length > 0;

  return (
    <ThemedView style={[styles.container, { backgroundColor: theme.background }]}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="subtitle" style={styles.headerTitle}>
          Search Movies
        </ThemedText>

        <SearchBar value={query} onChangeText={setQuery} placeholder="Type movie title..." />

        {loading && (
          <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color={theme.text} />
            <ThemedText style={styles.feedbackText} themeColor="textSecondary">
              Searching database...
            </ThemedText>
          </View>
        )}

        {showSearchPrompt && (
          <View style={styles.centerContainer}>
            <EmptyState
              title="Find Movies"
              description="Search for cinematic gems by typing titles, keywords, or descriptions in the bar above."
              symbolName={{ ios: 'magnifyingglass.circle.fill', android: 'search', web: 'search' }}
            />
          </View>
        )}

        {showNoResults && (
          <View style={styles.centerContainer}>
            <EmptyState
              title="No Results Found"
              description={`We couldn't find any movies matching "${query}". Check your spelling or try another title.`}
              symbolName={{ ios: 'questionmark.circle', android: 'search_off', web: 'search' }}
            />
          </View>
        )}

        {error && (
          <View style={styles.centerContainer}>
            <EmptyState
              title="Search Error"
              description={error}
              symbolName={{ ios: 'exclamationmark.octagon.fill', android: 'error', web: 'error' }}
            />
          </View>
        )}

        {showResults && (
          <ScrollView
            style={styles.resultsScroll}
            contentContainerStyle={styles.resultsContent}
            showsVerticalScrollIndicator={false}
          >
            <ThemedText type="small" themeColor="textSecondary" style={styles.resultsCount}>
              FOUND {movies.length} MATCHING {movies.length === 1 ? 'MOVIE' : 'MOVIES'}
            </ThemedText>
            <View style={styles.movieGrid}>
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} variant="grid" />
              ))}
            </View>
          </ScrollView>
        )}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    marginTop: Spacing.three,
    marginBottom: Spacing.one,
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedbackText: {
    marginTop: Spacing.three,
  },
  resultsScroll: {
    flex: 1,
  },
  resultsContent: {
    paddingBottom: Spacing.four,
  },
  resultsCount: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: Spacing.three,
    marginTop: Spacing.two,
  },
  movieGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
