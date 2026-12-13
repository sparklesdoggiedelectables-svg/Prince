import {
  CreateLegacyDecorCheckoutBody,
  CreateLegacyDecorCheckoutResponse,
  GetLegacyDecorCheckoutStatusParams,
  GetLegacyDecorCheckoutStatusResponse,
  GetLegacyDecorSummaryResponse,
  ListLegacyDecorCatalogResponse,
} from "@workspace/api-zod";
import { legacyDecorProducts } from "@workspace/prince-legacy-catalog";
import { Router, type IRouter } from "express";
import { randomUUID } from "node:crypto";
import type Stripe from "stripe";
import { findStripePriceForLegacyDecor } from "../lib/stripeCatalog";
import { getUncachableStripeClient } from "../lib/stripeClient";

const router: IRouter = Router();

function getShippingSetup() {
  const rateId = process.env["PRINCE_LEGACY_SHIPPING_RATE_ID"]?.trim();
  const countries = (process.env["PRINCE_LEGACY_SHIPPING_COUNTRIES"] ?? "")
    .split(",")
    .map((country) => country.trim().toUpperCase())
    .filter((country) => /^[A-Z]{2}$/.test(country));
  const configured = Boolean(rateId && /^shr_[A-Za-z0-9]+$/.test(rateId) && countries.length);

  return {
    configured,
    rateId: configured ? rateId : undefined,
    countries: configured ? [...new Set(countries)] : [],
    notice: configured
      ? "Shipping is included for eligible U.S. orders."
      : "Secure checkout is unavailable while shipping rates are being configured.",
  };
}

function getPwaOrigin(): string {
  const configured = process.env["PRINCE_LEGACY_PWA_ORIGIN"]?.trim();
  const domain =
    process.env["REPLIT_DOMAINS"]?.split(",")[0]?.trim() ||
    process.env["REPLIT_DEV_DOMAIN"]?.trim();
  const value = configured || (domain ? `https://${domain}` : "");

  if (!value) {
    throw new Error("The PWA return address is not configured.");
  }

  const parsed = new URL(value);
  if (parsed.protocol !== "https:" && process.env["NODE_ENV"] === "production") {
    throw new Error("The PWA return address must use HTTPS.");
  }
  return parsed.origin;
}

router.get("/prince-legacy-decor/catalog", (req, res): void => {
  const shipping = getShippingSetup();
  const response = ListLegacyDecorCatalogResponse.parse({
    products: legacyDecorProducts,
    divisionLabel: "Division IV · Prince Legacy Decor",
    comingSoonLabel: "Division V · Coming Soon",
    checkoutEnabled: shipping.configured,
    shippingNotice: shipping.notice,
  });
  res.json(response);
});

router.get("/prince-legacy-decor/summary", (_req, res): void => {
  const prices = legacyDecorProducts.map((product) => product.priceCents);
  const response = GetLegacyDecorSummaryResponse.parse({
    productCount: legacyDecorProducts.length,
    categories: [...new Set(legacyDecorProducts.map((product) => product.category))],
    startingPriceCents: Math.min(...prices),
    endingPriceCents: Math.max(...prices),
    checkoutEnabled: getShippingSetup().configured,
  });
  res.json(response);
});

router.post("/prince-legacy-decor/checkout", async (req, res): Promise<void> => {
  const parsed = CreateLegacyDecorCheckoutBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      code: "invalid_cart",
      error: "Choose at least one valid product and quantity.",
    });
    return;
  }

  const shipping = getShippingSetup();
  if (!shipping.configured || !shipping.rateId) {
    res.status(409).json({
      code: "shipping_not_configured",
      error: shipping.notice,
    });
    return;
  }

  const quantities = new Map<string, number>();
  for (const item of parsed.data.items) {
    if (!legacyDecorProducts.some((product) => product.id === item.productId)) {
      res.status(400).json({
        code: "unknown_product",
        error: "The cart contains a product that is not in this catalog.",
      });
      return;
    }
    quantities.set(
      item.productId,
      (quantities.get(item.productId) ?? 0) + item.quantity,
    );
  }
  if ([...quantities.values()].some((quantity) => quantity > 20)) {
    res.status(400).json({
      code: "invalid_quantity",
      error: "A product quantity cannot exceed 20.",
    });
    return;
  }

  const lineItems = [];
  for (const [productId, quantity] of quantities) {
    const price = await findStripePriceForLegacyDecor(productId);
    if (!price) {
      req.log.warn({ productId }, "Stripe price missing for legacy decor product");
      res.status(503).json({
        code: "catalog_not_ready",
        error: "Secure checkout is not ready for one or more products.",
      });
      return;
    }
    lineItems.push({ price: price.priceId, quantity });
  }

  try {
    const stripe = await getUncachableStripeClient();
    const origin = getPwaOrigin();
    const session = await stripe.checkout.sessions.create(
      {
        mode: "payment",
        line_items: lineItems,
        shipping_address_collection: {
          allowed_countries: shipping.countries as Stripe.Checkout.SessionCreateParams.ShippingAddressCollection.AllowedCountry[],
        },
        shipping_options: [{ shipping_rate: shipping.rateId }],
        custom_text: {
          submit: {
            message:
              "Shipping is included for U.S. orders. Prices include tax. Exchanges are accepted within 30 days; no refunds except where required by law.",
          },
        },
        success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/cart?checkout=cancelled`,
        metadata: {
          division: "legacy-decor",
          platform: parsed.data.platform,
          catalog: "prince-legacy-decor",
        },
      },
      { idempotencyKey: randomUUID() },
    );

    if (!session.url) {
      req.log.error({ sessionId: session.id }, "Stripe did not return a checkout URL");
      res.status(502).json({
        code: "checkout_unavailable",
        error: "Stripe could not open checkout right now.",
      });
      return;
    }

    res.status(201).json(
      CreateLegacyDecorCheckoutResponse.parse({
        sessionId: session.id,
        checkoutUrl: session.url,
      }),
    );
  } catch (error) {
    req.log.error({ err: error }, "Could not create legacy decor checkout");
    res.status(502).json({
      code: "checkout_unavailable",
      error: "Secure checkout could not be started. Please try again.",
    });
  }
});

router.get(
  "/prince-legacy-decor/checkout/:sessionId",
  async (req, res): Promise<void> => {
    const params = GetLegacyDecorCheckoutStatusParams.safeParse(req.params);
    if (!params.success || !params.data.sessionId.startsWith("cs_")) {
      res.status(404).json({
        code: "checkout_not_found",
        error: "Checkout session was not found.",
      });
      return;
    }

    try {
      const stripe = await getUncachableStripeClient();
      const session = await stripe.checkout.sessions.retrieve(
        params.data.sessionId,
      );
      res.json(
        GetLegacyDecorCheckoutStatusResponse.parse({
          sessionId: session.id,
          status: session.status,
          paymentStatus: session.payment_status,
          amountTotalCents: session.amount_total,
        }),
      );
    } catch (error) {
      if (error instanceof Error && "code" in error && error.code === "resource_missing") {
        res.status(404).json({
          code: "checkout_not_found",
          error: "Checkout session was not found.",
        });
        return;
      }
      req.log.error({ err: error }, "Could not retrieve checkout status");
      res.status(502).json({
        code: "checkout_status_unavailable",
        error: "Checkout status could not be checked right now.",
      });
    }
  },
);

export default router;
