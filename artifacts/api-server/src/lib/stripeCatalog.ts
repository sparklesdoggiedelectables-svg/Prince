import { db } from "@workspace/db";
import { getLegacyDecorProduct } from "@workspace/prince-legacy-catalog";
import { sql } from "drizzle-orm";

export type StripeCatalogPrice = {
  priceId: string;
  unitAmount: number;
};

export async function findStripePriceForLegacyDecor(
  productId: string,
): Promise<StripeCatalogPrice | null> {
  const product = getLegacyDecorProduct(productId);
  if (!product) return null;

  const result = await db.execute(sql`
    SELECT id AS price_id, unit_amount
    FROM stripe.prices
    WHERE active = true
      AND currency = 'usd'
      AND metadata->>'catalog_product_id' = ${product.id}
      AND unit_amount = ${product.priceCents}
    ORDER BY created DESC
    LIMIT 1
  `);

  const row = result.rows[0] as
    | { price_id?: unknown; unit_amount?: unknown }
    | undefined;
  if (typeof row?.price_id !== "string" || typeof row.unit_amount !== "number") {
    return null;
  }

  return { priceId: row.price_id, unitAmount: row.unit_amount };
}
