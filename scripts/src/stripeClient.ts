import { ReplitConnectors } from "@replit/connectors-sdk";
import Stripe from "stripe";

type StripeConnectionResponse = {
  items?: Array<{
    settings?: {
      secret?: string;
      secret_key?: string;
    };
  }>;
};

async function getStripeSecretKey(): Promise<string> {
  const hostname = process.env["REPLIT_CONNECTORS_HOSTNAME"];
  if (!hostname) {
    throw new Error("Stripe connector host is not configured.");
  }

  const headers = await new ReplitConnectors().getProxyHeaders("stripe");
  const response = await fetch(
    `https://${hostname}/api/v2/connection?include_secrets=true&connector_names=stripe`,
    { headers, signal: AbortSignal.timeout(10_000) },
  );
  if (!response.ok) {
    throw new Error(`Unable to initialize Stripe integration (${response.status}).`);
  }

  const data = (await response.json()) as StripeConnectionResponse;
  const secretKey =
    data.items?.[0]?.settings?.secret ??
    data.items?.[0]?.settings?.secret_key;
  if (!secretKey) {
    throw new Error("Stripe is not connected to this Replit project.");
  }
  return secretKey;
}

export async function getUncachableStripeClient(): Promise<Stripe> {
  return new Stripe(await getStripeSecretKey());
}

export async function assertStripeTestMode(): Promise<void> {
  const secretKey = await getStripeSecretKey();
  if (!/^(sk|rk)_test_/.test(secretKey)) {
    throw new Error(
      "Product seeding is blocked unless the connected Stripe key is in test mode.",
    );
  }
}
