import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
  ImageBackground,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { princeHeroImage } from '@/constants/productImages';
import { useColors } from '@/hooks/useColors';

export default function CollectionStoryScreen() {
  const colors = useColors();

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
        <Text style={[styles.eyebrow, { color: colors.primary }]}>THE DOG BEHIND THE COLLECTION</Text>
        <Text style={[styles.title, { color: colors.foreground }]}>A little legacy, made with love.</Text>
        <ImageBackground
          source={princeHeroImage}
          resizeMode="cover"
          style={styles.portrait}
          imageStyle={styles.portraitImage}
          accessibilityLabel="Prince in his Stretch Luxe black and gold outfit"
        >
          <View
            style={[
              styles.portraitOverlay,
              { backgroundColor: colors.foreground, opacity: 0.24 },
            ]}
          />
          <View style={styles.portraitCaption}>
            <Text style={[styles.princeName, { color: colors.background }]}>
              Prince
            </Text>
            <Text style={[styles.princeLabel, { color: colors.primary }]}>
              THE ORIGINAL STYLE ICON
            </Text>
          </View>
        </ImageBackground>

        <View style={styles.story}>
          <Text style={[styles.storyTitle, { color: colors.foreground }]}>
            He makes every room feel more like home.
          </Text>
          <Text style={[styles.storyText, { color: colors.mutedForeground }]}>
            Prince is the inspiration behind this collection: a reminder that the
            little comforts we choose for our dogs become part of the life we
            share with them.
          </Text>
          <Text style={[styles.storyText, { color: colors.mutedForeground }]}>
            Division IV brings together the fountains, bowls, beds, and home
            accents that make a dog’s favorite corner feel considered.
          </Text>
        </View>

        <View
          style={[
            styles.nextChapter,
            { backgroundColor: colors.secondary, borderColor: colors.border },
          ]}
        >
          <Feather name="sun" size={20} color={colors.primary} />
          <View style={styles.nextCopy}>
            <Text style={[styles.nextEyebrow, { color: colors.mutedForeground }]}>
              NEXT IN THE HOUSE
            </Text>
            <Text style={[styles.nextTitle, { color: colors.foreground }]}>
              Division V · Coming Soon
            </Text>
          </View>
        </View>

        <Text style={[styles.disclaimer, { color: colors.mutedForeground }]}>
          Collection photographs are styled concepts. Confirm product
          specifications, materials, and availability before accepting orders.
        </Text>

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/')}
          style={({ pressed }) => [
            styles.shopButton,
            { backgroundColor: colors.primary, opacity: pressed ? 0.78 : 1 },
          ]}
          testID="button-return-to-shop"
        >
          <Text style={[styles.shopButtonText, { color: colors.primaryForeground }]}>
            Explore the collection
          </Text>
          <Feather name="arrow-right" size={16} color={colors.primaryForeground} />
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  webInset: { paddingTop: 67 },
  content: { paddingHorizontal: 18, paddingBottom: 108, paddingTop: 12, gap: 18 },
  eyebrow: { marginTop: 5, fontFamily: 'DMSans_700Bold', fontSize: 10, letterSpacing: 1.6 },
  title: { fontFamily: 'PlayfairDisplay_600SemiBold', fontSize: 29, lineHeight: 36 },
  portrait: { height: 360, justifyContent: 'flex-end', overflow: 'hidden', borderRadius: 14 },
  portraitImage: { borderRadius: 14 },
  portraitOverlay: { ...StyleSheet.absoluteFill },
  portraitCaption: { padding: 20, gap: 2 },
  princeName: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 31 },
  princeLabel: { fontFamily: 'DMSans_700Bold', fontSize: 9, letterSpacing: 2 },
  story: { gap: 10, paddingTop: 3 },
  storyTitle: { fontFamily: 'PlayfairDisplay_600SemiBold', fontSize: 21, lineHeight: 28 },
  storyText: { fontFamily: 'DMSans_400Regular', fontSize: 14, lineHeight: 22 },
  nextChapter: { padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderRadius: 12 },
  nextCopy: { gap: 3 },
  nextEyebrow: { fontFamily: 'DMSans_700Bold', fontSize: 9, letterSpacing: 1.6 },
  nextTitle: { fontFamily: 'PlayfairDisplay_600SemiBold', fontSize: 17 },
  disclaimer: { fontFamily: 'DMSans_400Regular', fontSize: 11, lineHeight: 17 },
  shopButton: { minHeight: 48, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, borderRadius: 24 },
  shopButtonText: { fontFamily: 'DMSans_700Bold', fontSize: 13 },
});
