import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ImageBackground,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  getGetLegacyDecorSummaryQueryKey,
  getListLegacyDecorCatalogQueryKey,
  useGetLegacyDecorSummary,
  useListLegacyDecorCatalog,
} from '@workspace/api-client-react';
import { ProductCard } from '@/components/ProductCard';
import { useCart } from '@/components/CartProvider';
import { princeHeroImage } from '@/constants/productImages';
import { useColors } from '@/hooks/useColors';

const categories = ['All', 'Fountains', 'Bowls & Feeders', 'Beds & Loungers', 'Home Accents'];

export default function ShopScreen() {
  const colors = useColors();
  const { itemCount } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const catalogQuery = useListLegacyDecorCatalog({
    query: { queryKey: getListLegacyDecorCatalogQueryKey() },
  });
  const summaryQuery = useGetLegacyDecorSummary({
    query: { queryKey: getGetLegacyDecorSummaryQueryKey() },
  });

  const products = catalogQuery.data?.products ?? [];
  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((product) => product.category === selectedCategory);
  const rows = [];
  for (let index = 0; index < filteredProducts.length; index += 2) {
    rows.push(filteredProducts.slice(index, index + 2));
  }
  const summary = summaryQuery.data;

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[
        styles.safeArea,
        { backgroundColor: colors.background },
        Platform.OS === 'web' && styles.webInset,
      ]}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topBar}>
          <View>
            <Text style={[styles.brand, { color: colors.foreground }]}>PRINCE</Text>
            <Text style={[styles.brandSub, { color: colors.mutedForeground }]}>
              LEGACY DECOR
            </Text>
          </View>
          <View style={[styles.bagBadge, { backgroundColor: colors.secondary }]}>
            <Feather name="shopping-bag" size={16} color={colors.foreground} />
            <Text style={[styles.bagBadgeText, { color: colors.foreground }]}>
              {itemCount}
            </Text>
          </View>
        </View>

        <ImageBackground
          source={princeHeroImage}
          resizeMode="cover"
          style={styles.hero}
          imageStyle={styles.heroImage}
          accessibilityLabel="Prince wearing his black and gold Stretch Luxe look"
        >
          <View
            style={[
              styles.heroShade,
              { backgroundColor: colors.foreground, opacity: 0.42 },
            ]}
          />
          <View style={styles.heroCopy}>
            <Text style={[styles.heroEyebrow, { color: colors.primary }]}>
              A LIFE WELL LOVED
            </Text>
            <Text style={[styles.heroTitle, { color: colors.background }]}>
              Made for his place at home.
            </Text>
            <Text style={[styles.heroCaption, { color: colors.background }]}>
              Prince’s edit of considered comforts for the dog who makes a house
              feel like yours.
            </Text>
          </View>
        </ImageBackground>

        <View style={styles.collectionIntro}>
          <Text style={[styles.eyebrow, { color: colors.primary }]}>DIVISION IV</Text>
          <Text style={[styles.title, { color: colors.foreground }]}>
            Prince Legacy Decor
          </Text>
          <Text style={[styles.intro, { color: colors.mutedForeground }]}>
            Thoughtful pieces for a softer, more beautiful everyday.
          </Text>
          {summary && (
            <Text style={[styles.summary, { color: colors.mutedForeground }]}>
              {summary.productCount} considered pieces ·{' '}
              {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(summary.startingPriceCents / 100)}
              {' – '}
              {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(summary.endingPriceCents / 100)}
            </Text>
          )}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
          accessibilityLabel="Filter products by category"
        >
          {categories.map((category) => {
            const selected = selectedCategory === category;
            return (
              <Pressable
                key={category}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => setSelectedCategory(category)}
                style={[
                  styles.categoryPill,
                  {
                    backgroundColor: selected ? colors.foreground : colors.card,
                    borderColor: selected ? colors.foreground : colors.border,
                  },
                ]}
                testID={`button-category-${category.toLowerCase().replaceAll(' ', '-')}`}
              >
                <Text
                  style={[
                    styles.categoryPillText,
                    { color: selected ? colors.background : colors.foreground },
                  ]}
                >
                  {category}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {catalogQuery.isLoading ? (
          <View style={styles.loadingState}>
            <ActivityIndicator color={colors.primary} />
            <Text style={[styles.stateText, { color: colors.mutedForeground }]}>
              Preparing Prince’s collection…
            </Text>
          </View>
        ) : catalogQuery.isError ? (
          <View style={styles.errorState}>
            <Text style={[styles.stateTitle, { color: colors.foreground }]}>
              The collection could not load.
            </Text>
            <Text style={[styles.stateText, { color: colors.mutedForeground }]}>
              Check your connection and try again.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => void catalogQuery.refetch()}
              style={[styles.retryButton, { backgroundColor: colors.primary }]}
              testID="button-retry-catalog"
            >
              <Text style={[styles.retryLabel, { color: colors.primaryForeground }]}>
                Try again
              </Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.grid}>
            {rows.map((row, rowIndex) => (
              <View key={`product-row-${rowIndex}`} style={styles.productRow}>
                {row.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
                {row.length === 1 && <View style={styles.emptyColumn} />}
              </View>
            ))}
          </View>
        )}

        <View
          style={[
            styles.comingSoon,
            { backgroundColor: colors.secondary, borderColor: colors.border },
          ]}
        >
          <Feather name="sun" size={18} color={colors.primary} />
          <View style={styles.comingCopy}>
            <Text style={[styles.comingEyebrow, { color: colors.mutedForeground }]}>
              THE NEXT CHAPTER
            </Text>
            <Text style={[styles.comingTitle, { color: colors.foreground }]}>
              Division V · Coming Soon
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  webInset: { paddingTop: 67 },
  scrollView: { flex: 1, minHeight: 0 },
  content: { flexGrow: 1, paddingHorizontal: 18, paddingBottom: 108, gap: 20 },
  topBar: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 19, letterSpacing: 2.2 },
  brandSub: { marginTop: 1, fontFamily: 'DMSans_600SemiBold', fontSize: 9, letterSpacing: 2.3 },
  bagBadge: {
    minWidth: 44,
    height: 38,
    paddingHorizontal: 10,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  bagBadgeText: { fontFamily: 'DMSans_700Bold', fontSize: 12 },
  hero: { minHeight: 260, justifyContent: 'flex-end', overflow: 'hidden', borderRadius: 14 },
  heroImage: { borderRadius: 14 },
  heroShade: { ...StyleSheet.absoluteFill },
  heroCopy: { paddingHorizontal: 20, paddingBottom: 20, gap: 7 },
  heroEyebrow: { fontFamily: 'DMSans_700Bold', fontSize: 10, letterSpacing: 2.1 },
  heroTitle: { maxWidth: 280, fontFamily: 'PlayfairDisplay_700Bold', fontSize: 29, lineHeight: 34 },
  heroCaption: { maxWidth: 285, fontFamily: 'DMSans_400Regular', fontSize: 13, lineHeight: 19 },
  collectionIntro: { gap: 5, paddingTop: 2 },
  eyebrow: { fontFamily: 'DMSans_700Bold', fontSize: 10, letterSpacing: 2 },
  title: { fontFamily: 'PlayfairDisplay_600SemiBold', fontSize: 30, lineHeight: 37 },
  intro: { maxWidth: 335, fontFamily: 'DMSans_400Regular', fontSize: 14, lineHeight: 21 },
  summary: { marginTop: 4, fontFamily: 'DMSans_500Medium', fontSize: 12 },
  categoryList: { gap: 8, paddingRight: 18 },
  categoryPill: {
    minHeight: 34,
    paddingHorizontal: 13,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 18,
  },
  categoryPillText: { fontFamily: 'DMSans_600SemiBold', fontSize: 11 },
  grid: { gap: 12 },
  productRow: { flexDirection: 'row', gap: 12 },
  emptyColumn: { flex: 1 },
  loadingState: { minHeight: 190, alignItems: 'center', justifyContent: 'center', gap: 10 },
  errorState: { minHeight: 190, alignItems: 'center', justifyContent: 'center', gap: 9 },
  stateTitle: { fontFamily: 'PlayfairDisplay_600SemiBold', fontSize: 20 },
  stateText: { fontFamily: 'DMSans_400Regular', fontSize: 13, textAlign: 'center' },
  retryButton: { marginTop: 4, paddingHorizontal: 17, paddingVertical: 10, borderRadius: 20 },
  retryLabel: { fontFamily: 'DMSans_700Bold', fontSize: 12 },
  comingSoon: { padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderRadius: 12 },
  comingCopy: { gap: 3 },
  comingEyebrow: { fontFamily: 'DMSans_700Bold', fontSize: 9, letterSpacing: 1.7 },
  comingTitle: { fontFamily: 'PlayfairDisplay_600SemiBold', fontSize: 17 },
});
