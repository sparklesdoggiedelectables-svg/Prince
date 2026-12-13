import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as WebBrowser from 'expo-web-browser';
import {
  getListLegacyDecorCatalogQueryKey,
  useCreateLegacyDecorCheckout,
  useListLegacyDecorCatalog,
} from '@workspace/api-client-react';
import { useCart } from '@/components/CartProvider';
import { legacyDecorImages } from '@/constants/productImages';
import { useColors } from '@/hooks/useColors';

function formatPrice(priceCents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(priceCents / 100);
}

export default function CartScreen() {
  const colors = useColors();
  const { items, itemCount, isReady, storageError, setQuantity, removeItem } = useCart();
  const catalogQuery = useListLegacyDecorCatalog({
    query: { queryKey: getListLegacyDecorCatalogQueryKey() },
  });
  const checkoutMutation = useCreateLegacyDecorCheckout();
  const [browserError, setBrowserError] = useState(false);
  const products = catalogQuery.data?.products ?? [];
  const cartProducts = items
    .map((line) => ({
      line,
      product: products.find((product) => product.id === line.productId),
    }))
    .filter(
      (entry): entry is { line: (typeof items)[number]; product: NonNullable<typeof entry.product> } =>
        Boolean(entry.product),
    );
  const subtotal = cartProducts.reduce(
    (total, entry) => total + entry.product.priceCents * entry.line.quantity,
    0,
  );
  const checkoutEnabled = catalogQuery.data?.checkoutEnabled === true;

  const startCheckout = () => {
    if (!checkoutEnabled || cartProducts.length === 0 || checkoutMutation.isPending) {
      return;
    }
    setBrowserError(false);
    checkoutMutation.mutate(
      {
        data: {
          items: cartProducts.map(({ line }) => ({
            productId: line.productId,
            quantity: line.quantity,
          })),
          platform: 'mobile',
        },
      },
      {
        onSuccess: async (session) => {
          try {
            await WebBrowser.openBrowserAsync(session.checkoutUrl);
          } catch {
            setBrowserError(true);
          }
        },
      },
    );
  };

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[
        styles.safeArea,
        { backgroundColor: colors.background },
        Platform.OS === 'web' && styles.webInset,
      ]}
    >
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[styles.eyebrow, { color: colors.primary }]}>YOUR CONSIDERED SELECTION</Text>
        <Text style={[styles.title, { color: colors.foreground }]}>Your bag</Text>
        {storageError && (
          <Text style={[styles.notice, { color: colors.destructive }]}>
            This device could not save your bag. Keep this screen open while you shop.
          </Text>
        )}

        {!isReady || catalogQuery.isLoading ? (
          <View style={styles.state}>
            <ActivityIndicator color={colors.primary} />
            <Text style={[styles.stateText, { color: colors.mutedForeground }]}>
              Checking your saved pieces…
            </Text>
          </View>
        ) : catalogQuery.isError ? (
          <View style={styles.state}>
            <Text style={[styles.stateTitle, { color: colors.foreground }]}>
              Your bag could not load.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => void catalogQuery.refetch()}
              style={[styles.primaryButton, { backgroundColor: colors.primary }]}
              testID="button-retry-cart"
            >
              <Text style={[styles.primaryButtonText, { color: colors.primaryForeground }]}>
                Try again
              </Text>
            </Pressable>
          </View>
        ) : cartProducts.length === 0 ? (
          <View
            style={[
              styles.emptyState,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <Feather name="shopping-bag" size={28} color={colors.primary} />
            <Text style={[styles.stateTitle, { color: colors.foreground }]}>
              Your bag is waiting.
            </Text>
            <Text style={[styles.stateText, { color: colors.mutedForeground }]}>
              Choose a piece that feels at home, and it will be kept here for you.
            </Text>
          </View>
        ) : (
          <>
            <View style={styles.items}>
              {cartProducts.map(({ line, product }) => (
                <View
                  key={product.id}
                  style={[
                    styles.item,
                    { backgroundColor: colors.card, borderColor: colors.border },
                  ]}
                  testID={`row-cart-${product.id}`}
                >
                  <Image
                    source={legacyDecorImages[product.id]}
                    style={styles.itemImage}
                    resizeMode="cover"
                    accessibilityLabel={product.name}
                  />
                  <View style={styles.itemBody}>
                    <Text style={[styles.itemCategory, { color: colors.mutedForeground }]}>
                      {product.category}
                    </Text>
                    <Text style={[styles.itemName, { color: colors.foreground }]} numberOfLines={2}>
                      {product.name}
                    </Text>
                    <Text style={[styles.itemPrice, { color: colors.foreground }]}>
                      {formatPrice(product.priceCents * line.quantity)}
                    </Text>
                    <View style={styles.quantityRow}>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Decrease ${product.name} quantity`}
                        onPress={() => setQuantity(product.id, line.quantity - 1)}
                        style={[styles.quantityButton, { borderColor: colors.border }]}
                        testID={`button-decrease-${product.id}`}
                      >
                        <Feather name="minus" size={14} color={colors.foreground} />
                      </Pressable>
                      <Text
                        style={[styles.quantityText, { color: colors.foreground }]}
                        testID={`text-quantity-${product.id}`}
                      >
                        {line.quantity}
                      </Text>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Increase ${product.name} quantity`}
                        onPress={() => setQuantity(product.id, line.quantity + 1)}
                        style={[styles.quantityButton, { borderColor: colors.border }]}
                        testID={`button-increase-${product.id}`}
                      >
                        <Feather name="plus" size={14} color={colors.foreground} />
                      </Pressable>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Remove ${product.name}`}
                        onPress={() => removeItem(product.id)}
                        style={styles.removeButton}
                        testID={`button-remove-${product.id}`}
                      >
                        <Feather name="trash-2" size={14} color={colors.mutedForeground} />
                      </Pressable>
                    </View>
                  </View>
                </View>
              ))}
            </View>

            {cartProducts.length < items.length && (
              <Text style={[styles.notice, { color: colors.mutedForeground }]}>
                Some saved items are no longer in this catalog.
              </Text>
            )}

            <View
              style={[
                styles.summary,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <Text style={[styles.summaryTitle, { color: colors.foreground }]}>
                Order summary
              </Text>
              <View style={styles.summaryRow}>
                <Text style={[styles.summaryLabel, { color: colors.mutedForeground }]}>Pieces</Text>
                <Text style={[styles.summaryValue, { color: colors.foreground }]}>{itemCount}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={[styles.summaryLabel, { color: colors.mutedForeground }]}>Subtotal</Text>
                <Text
                  style={[styles.summaryTotal, { color: colors.foreground }]}
                  testID="text-subtotal"
                >
                  {formatPrice(subtotal)}
                </Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={[styles.summaryLabel, { color: colors.mutedForeground }]}>Shipping</Text>
                <Text style={[styles.summaryValue, { color: colors.foreground }]}>Included (U.S.)</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={[styles.summaryLabel, { color: colors.mutedForeground }]}>Tax</Text>
                <Text style={[styles.summaryValue, { color: colors.foreground }]}>Included in prices</Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: !checkoutEnabled || checkoutMutation.isPending }}
                onPress={startCheckout}
                disabled={!checkoutEnabled || checkoutMutation.isPending}
                style={({ pressed }) => [
                  styles.primaryButton,
                  {
                    backgroundColor: checkoutEnabled ? colors.primary : colors.muted,
                    opacity: pressed && checkoutEnabled ? 0.78 : 1,
                  },
                ]}
                testID="button-checkout"
              >
                {checkoutMutation.isPending ? (
                  <ActivityIndicator color={colors.primaryForeground} />
                ) : (
                  <>
                    <Text
                      style={[
                        styles.primaryButtonText,
                        {
                          color: checkoutEnabled
                            ? colors.primaryForeground
                            : colors.mutedForeground,
                        },
                      ]}
                    >
                      Continue to secure checkout
                    </Text>
                    <Feather
                      name="arrow-up-right"
                      size={16}
                      color={checkoutEnabled ? colors.primaryForeground : colors.mutedForeground}
                    />
                  </>
                )}
              </Pressable>
              {!checkoutEnabled && (
                <Text
                  style={[styles.notice, { color: colors.mutedForeground }]}
                  testID="text-checkout-disabled"
                >
                  {catalogQuery.data?.shippingNotice ??
                    'Checkout is paused while shipping is being configured. Your bag stays saved on this device.'}
                </Text>
              )}
              {(checkoutMutation.isError || browserError) && (
                <Text style={[styles.notice, { color: colors.destructive }]} testID="text-checkout-error">
                  Secure checkout could not be opened. Your bag is still saved; please try again.
                </Text>
              )}
              <Text style={[styles.securityNote, { color: colors.mutedForeground }]}>
                Card details are entered only on Stripe’s secure checkout page.
              </Text>
              <Text style={[styles.policyNote, { color: colors.mutedForeground }]} testID="text-return-policy">
                Exchanges are accepted within 30 days. No refunds, except where required by law.
              </Text>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  webInset: { paddingTop: 67 },
  content: { paddingHorizontal: 18, paddingBottom: 108, paddingTop: 12, gap: 8 },
  eyebrow: { marginTop: 6, fontFamily: 'DMSans_700Bold', fontSize: 10, letterSpacing: 1.7 },
  title: { marginBottom: 13, fontFamily: 'PlayfairDisplay_600SemiBold', fontSize: 32 },
  items: { gap: 12 },
  item: { padding: 10, flexDirection: 'row', gap: 12, borderWidth: 1, borderRadius: 12 },
  itemImage: { width: 98, height: 112, borderRadius: 8 },
  itemBody: { flex: 1, justifyContent: 'center', gap: 4 },
  itemCategory: { fontFamily: 'DMSans_500Medium', fontSize: 9, letterSpacing: 1.1, textTransform: 'uppercase' },
  itemName: { fontFamily: 'PlayfairDisplay_600SemiBold', fontSize: 15, lineHeight: 19 },
  itemPrice: { marginTop: 2, fontFamily: 'DMSans_700Bold', fontSize: 13 },
  quantityRow: { marginTop: 4, flexDirection: 'row', alignItems: 'center', gap: 9 },
  quantityButton: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderRadius: 14 },
  quantityText: { minWidth: 16, textAlign: 'center', fontFamily: 'DMSans_600SemiBold', fontSize: 12 },
  removeButton: { marginLeft: 'auto', padding: 7 },
  summary: { marginTop: 12, padding: 16, gap: 13, borderWidth: 1, borderRadius: 12 },
  summaryTitle: { fontFamily: 'PlayfairDisplay_600SemiBold', fontSize: 20 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between' },
  summaryLabel: { fontFamily: 'DMSans_400Regular', fontSize: 13 },
  summaryValue: { fontFamily: 'DMSans_600SemiBold', fontSize: 13 },
  summaryTotal: { fontFamily: 'DMSans_700Bold', fontSize: 15 },
  primaryButton: { minHeight: 48, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, borderRadius: 24 },
  primaryButtonText: { fontFamily: 'DMSans_700Bold', fontSize: 13 },
  securityNote: { textAlign: 'center', fontFamily: 'DMSans_400Regular', fontSize: 11, lineHeight: 16 },
  policyNote: { textAlign: 'center', fontFamily: 'DMSans_400Regular', fontSize: 11, lineHeight: 16 },
  notice: { fontFamily: 'DMSans_400Regular', fontSize: 12, lineHeight: 18 },
  state: { minHeight: 230, alignItems: 'center', justifyContent: 'center', gap: 12 },
  stateTitle: { fontFamily: 'PlayfairDisplay_600SemiBold', fontSize: 20 },
  stateText: { maxWidth: 280, textAlign: 'center', fontFamily: 'DMSans_400Regular', fontSize: 13, lineHeight: 19 },
  emptyState: { minHeight: 230, padding: 24, alignItems: 'center', justifyContent: 'center', gap: 12, borderWidth: 1, borderRadius: 12 },
});
