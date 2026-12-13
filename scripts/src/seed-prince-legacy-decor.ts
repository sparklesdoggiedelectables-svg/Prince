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
        price.type === "one_time" &&
        price.tax_behavior === "inclusive",
    );
    if (!currentPrice) {
      const unspecifiedPrice = prices.data.find(
        (price) =>
          price.unit_amount === item.priceCents &&
          price.currency === "usd" &&
          price.metadata["catalog_product_id"] === item.id &&
          price.type === "one_time" &&
          price.tax_behavior === null,
      );
      if (unspecifiedPrice) {
        await stripe.prices.update(unspecifiedPrice.id, {
          tax_behavior: "inclusive",
        });
        continue;
      }

      await stripe.prices.create({
        product: product.id,
        unit_amount: item.priceCents,
        currency: "usd",
        tax_behavior: "inclusive",
        metadata: { catalog_product_id: item.id },
      });
    }
  }

  const shippingRates = await stripe.shippingRates.list({
    active: true,
    limit: 100,
  });
  let includedShipping = shippingRates.data.find(
    (rate) =>
      rate.metadata["catalog"] === "prince-legacy-decor" &&
      rate.metadata["shipping_policy"] === "included" &&
      rate.type === "fixed_amount" &&
      rate.fixed_amount?.amount === 0 &&
      rate.fixed_amount.currency === "usd",
  );
  if (!includedShipping) {
    includedShipping = await stripe.shippingRates.create({
      type: "fixed_amount",
      display_name: "Shipping included",
      fixed_amount: { amount: 0, currency: "usd" },
      tax_behavior: "inclusive",
      metadata: {
        catalog: "prince-legacy-decor",
        shipping_policy: "included",
      },
    });
  }

  console.info(
    `Stripe test catalog ready: ${legacyDecorProducts.length} Prince Legacy Decor products.`,
  );
  console.info(`PRINCE_LEGACY_SHIPPING_RATE_ID=${includedShipping.id}`);
}

seedProducts().catch((error: unknown) => {
  console.error(
    "Could not seed Prince Legacy Decor test products:",
    error instanceof Error ? error.message : "Unknown error",
  );
  process.exitCode = 1;
});
