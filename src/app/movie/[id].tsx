import React from 'react';
import {
  StyleSheet,
  ScrollView,
  View,
  ActivityIndicator,
  Pressable,
  Platform,
  Dimensions,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useMovieDetails } from '@/hooks/use-movies';
import { useWatchlistStore } from '@/store/useWatchlistStore';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function MovieDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  
  const movieId = Number(id);
  const { movie, loading, error } = useMovieDetails(movieId);
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlistStore();

  const isSaved = movie ? isInWatchlist(movie.id) : false;

  const handleToggleWatchlist = () => {
    if (!movie) return;
    if (isSaved) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  const formatRuntime = (minutes?: number) => {
    if (!minutes) return '';
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
  };

  const getReleaseYear = (date?: string) => {
    if (!date) return '';
    return date.split('-')[0];
  };

  if (loading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.text} />
        <ThemedText style={styles.loadingText} themeColor="textSecondary">
          Loading cinematic details...
        </ThemedText>
      </ThemedView>
    );
  }

  if (error || !movie) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <SymbolView
          name={{ ios: 'exclamationmark.octagon.fill', android: 'error', web: 'error' } as any}
          size={48}
          tintColor={theme.textSecondary}
        />
        <ThemedText type="subtitle" style={styles.errorText}>
          {error || 'Movie not found'}
        </ThemedText>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.backBtnText,
            { backgroundColor: theme.text },
            pressed && styles.pressed,
          ]}
        >
          <ThemedText style={{ color: theme.background, fontWeight: '600' }}>
            Go Back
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
      {/* Backdrop Backdrop Banner */}
      <View style={styles.backdropContainer}>
        <Image
          source={{ uri: movie.backdropPath }}
          style={styles.backdropImage}
          contentFit="cover"
          transition={300}
        />
        {/* Transparent dark gradient simulation */}
        <View style={styles.gradientOverlay} />
      </View>

      {/* Header Back Button */}
      <SafeAreaView 
        edges={['top']} 
        style={[styles.backButtonContainer, { top: Platform.OS === 'ios' ? 0 : insets.top + Spacing.two }]}
      >
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.backCircleBtn,
            { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
            pressed && styles.pressed,
          ]}
        >
          <SymbolView
            name={{ ios: 'chevron.backward', android: 'arrow_back', web: 'arrow_back' } as any}
            size={22}
            tintColor="#ffffff"
          />
        </Pressable>
      </SafeAreaView>

      {/* Content Section */}
      <View style={[styles.bodyContent, { marginTop: -60 }]}>
        <View style={styles.titleRow}>
          <View style={{ flex: 1 }}>
            <ThemedText type="title" style={styles.title}>
              {movie.title}
            </ThemedText>
            {movie.tagline && (
              <ThemedText type="small" themeColor="textSecondary" style={styles.tagline}>
                "{movie.tagline}"
              </ThemedText>
            )}
          </View>
        </View>

        {/* Quick Details Row */}
        <View style={styles.metadataRow}>
          <View style={styles.metadataItem}>
            <SymbolView
              name={{ ios: 'calendar', android: 'calendar_today', web: 'calendar_today' } as any}
              size={14}
              tintColor={theme.textSecondary}
            />
            <ThemedText type="small" themeColor="textSecondary">
              {getReleaseYear(movie.releaseDate)}
            </ThemedText>
          </View>
          <View style={styles.metadataDivider} />
          <View style={styles.metadataItem}>
            <SymbolView
              name={{ ios: 'clock', android: 'schedule', web: 'schedule' } as any}
              size={14}
              tintColor={theme.textSecondary}
            />
            <ThemedText type="small" themeColor="textSecondary">
              {formatRuntime(movie.runtime)}
            </ThemedText>
          </View>
          <View style={styles.metadataDivider} />
          <View style={styles.metadataItem}>
            <SymbolView
              name={{ ios: 'star.fill', android: 'star', web: 'star' } as any}
              size={14}
              tintColor="#FFD700"
            />
            <ThemedText type="smallBold">
              {movie.voteAverage}
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              ({movie.voteCount})
            </ThemedText>
          </View>
        </View>

        {/* Genre Pills */}
        {movie.genres && movie.genres.length > 0 && (
          <View style={styles.genresRow}>
            {movie.genres.map((genre) => (
              <View key={genre} style={[styles.genrePill, { backgroundColor: theme.backgroundElement }]}>
                <ThemedText type="smallBold" themeColor="textSecondary" style={{ fontSize: 12 }}>
                  {genre}
                </ThemedText>
              </View>
            ))}
          </View>
        )}

        {/* Overview */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Synopsis
          </ThemedText>
          <ThemedText style={styles.overviewText} themeColor="textSecondary">
            {movie.overview}
          </ThemedText>
        </View>

        {/* Cast List */}
        {movie.cast && movie.cast.length > 0 && (
          <View style={styles.section}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Key Cast
            </ThemedText>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.castList}
            >
              {movie.cast.map((actor) => (
                <View key={actor.name} style={styles.actorCard}>
                  <Image
                    source={{ uri: actor.profilePath }}
                    style={styles.actorImage}
                    contentFit="cover"
                    transition={200}
                  />
                  <ThemedText numberOfLines={1} type="smallBold" style={styles.actorName}>
                    {actor.name}
                  </ThemedText>
                  <ThemedText numberOfLines={1} type="small" themeColor="textSecondary" style={styles.actorCharacter}>
                    {actor.character}
                  </ThemedText>
                </View>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Watchlist Toggle Button */}
        <Pressable
          onPress={handleToggleWatchlist}
          style={({ pressed }) => [
            styles.watchlistBtn,
            {
              backgroundColor: isSaved ? theme.backgroundElement : theme.text,
              borderColor: isSaved ? theme.textSecondary : 'transparent',
              borderWidth: isSaved ? 1 : 0,
            },
            pressed && styles.pressed,
          ]}
        >
          <SymbolView
            name={{
              ios: isSaved ? 'bookmark.slash.fill' : 'bookmark.fill',
              android: isSaved ? 'bookmark_remove' : 'bookmark',
              web: isSaved ? 'bookmark_remove' : 'bookmark',
            } as any}
            size={18}
            tintColor={isSaved ? theme.text : theme.background}
          />
          <ThemedText
            style={[
              styles.watchlistBtnText,
              { color: isSaved ? theme.text : theme.background },
            ]}
          >
            {isSaved ? 'Remove from Watchlist' : 'Add to Watchlist'}
          </ThemedText>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: Spacing.six,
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
    textAlign: 'center',
    paddingHorizontal: Spacing.four,
  },
  backBtnText: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.four,
    marginTop: Spacing.two,
  },
  backdropContainer: {
    width: '100%',
    height: 300,
    backgroundColor: '#1E1E22',
    position: 'relative',
  },
  backdropImage: {
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  backButtonContainer: {
    position: 'absolute',
    left: Spacing.four,
    zIndex: 10,
  },
  backCircleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bodyContent: {
    borderTopLeftRadius: Spacing.four,
    borderTopRightRadius: Spacing.four,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.five,
    backgroundColor: 'transparent',
  },
  titleRow: {
    marginBottom: Spacing.two,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    lineHeight: 32,
    color: '#ffffff', // forced white text for visual clarity on overlapping top backdrop
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  tagline: {
    fontStyle: 'italic',
    marginTop: Spacing.one,
    fontSize: 14,
    color: '#E0E1E6',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  metadataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.three,
    gap: Spacing.two + Spacing.half,
  },
  metadataItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  metadataDivider: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#B0B4BA',
  },
  genresRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
    marginBottom: Spacing.four,
  },
  genrePill: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
    borderRadius: Spacing.three,
  },
  section: {
    marginBottom: Spacing.five,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: Spacing.two,
  },
  overviewText: {
    fontSize: 15,
    lineHeight: 22,
  },
  castList: {
    paddingVertical: Spacing.one,
  },
  actorCard: {
    width: 100,
    marginRight: Spacing.four,
    alignItems: 'center',
  },
  actorImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#1E1E22',
    marginBottom: Spacing.two,
  },
  actorName: {
    fontSize: 12,
    textAlign: 'center',
    width: '100%',
  },
  actorCharacter: {
    fontSize: 11,
    textAlign: 'center',
    width: '100%',
    marginTop: 2,
  },
  watchlistBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 52,
    borderRadius: Spacing.three,
    gap: Spacing.two,
    marginTop: Spacing.two,
  },
  watchlistBtnText: {
    fontSize: 16,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.8,
  },
});
