import { legacyDecorProducts } from "@workspace/prince-legacy-catalog";
import { assertStripeTestMode, getUncachableStripeClient } from "./stripeClient";

async function seedProducts(): Promise<void> {
  await assertStripeTestMode();
  const stripe = await getUncachableStripeClient();

  for (const item of legacyDecorProducts) {
    const search = await stripe.products.search({
      query: `metadata['catalog_product_id']:'${item.id}'`,
    });
    let product = search.data.find((candidate) => candidate.active);
    if (!product) {
      product = await stripe.products.create({
        name: item.name,
        description: item.description,
        metadata: {
          catalog_product_id: item.id,
          division: item.division,
          collection: "prince-legacy-decor",
          category: item.category,
          image: item.image,
        },
      });
    }

    const prices = await stripe.prices.list({
      product: product.id,
      active: true,
      limit: 100,
    });
    const currentPrice = prices.data.find(
      (price) =>
        price.unit_amount === item.priceCents &&
        price.currency === "usd" &&
        price.metadata["catalog_product_id"] === item.id &&
        price.type === "one_time",
    );
    if (!currentPrice) {
      await stripe.prices.create({
        product: product.id,
        unit_amount: item.priceCents,
        currency: "usd",
        metadata: { catalog_product_id: item.id },
      });
    }
  }

  console.info(
    `Stripe test catalog ready: ${legacyDecorProducts.length} Prince Legacy Decor products.`,
  );
}

seedProducts().catch((error: unknown) => {
  console.error(
    "Could not seed Prince Legacy Decor test products:",
    error instanceof Error ? error.message : "Unknown error",
  );
  process.exitCode = 1;
});
