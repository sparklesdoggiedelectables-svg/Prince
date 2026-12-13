import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useCart } from '@/components/CartProvider';
import { legacyDecorImages } from '@/constants/productImages';
import { useColors } from '@/hooks/useColors';

export type CatalogProduct = {
  id: string;
  name: string;
  priceCents: number;
  image: string;
  category: string;
  description: string;
};

function formatPrice(priceCents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(priceCents / 100);
}

export function ProductCard({ product }: { product: CatalogProduct }) {
  const colors = useColors();
  const { addItem } = useCart();

  const addToBag = () => {
    addItem(product.id);
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
      testID={`card-product-${product.id}`}
    >
      <Image
        source={legacyDecorImages[product.id]}
        style={styles.image}
        resizeMode="cover"
        accessibilityLabel={product.name}
      />
      <View style={styles.details}>
        <Text style={[styles.category, { color: colors.mutedForeground }]}>
          {product.category}
        </Text>
        <Text
          style={[styles.name, { color: colors.foreground }]}
          numberOfLines={2}
        >
          {product.name}
        </Text>
        <View style={styles.purchaseRow}>
          <Text style={[styles.price, { color: colors.foreground }]}>
            {formatPrice(product.priceCents)}
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name} to bag`}
            onPress={addToBag}
            style={({ pressed }) => [
              styles.addButton,
              {
                backgroundColor: colors.primary,
                opacity: pressed ? 0.78 : 1,
              },
            ]}
            testID={`button-add-${product.id}`}
          >
            <Feather name="plus" size={17} color={colors.primaryForeground} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    overflow: 'hidden',
    borderWidth: 1,
    borderRadius: 10,
  },
  image: {
    width: '100%',
    aspectRatio: 0.95,
  },
  details: {
    padding: 12,
    gap: 5,
  },
  category: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 10,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  name: {
    minHeight: 40,
    fontFamily: 'PlayfairDisplay_600SemiBold',
    fontSize: 15,
    lineHeight: 20,
  },
  purchaseRow: {
    minHeight: 38,
    marginTop: 3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 14,
  },
  addButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 17,
  },
});
