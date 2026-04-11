export type EnvConfig = {
  port: number;
  nodeEnv: string;
  shopifyStoreUrl?: string;
  shopifyAccessToken?: string;
  googleSheetId?: string;
  smsProviderSecret?: string;
};

const parsePort = (value: string | undefined): number => {
  const parsed = Number(value);
  if (!value || Number.isNaN(parsed) || parsed <= 0) {
    return 3000;
  }
  return parsed;
};

export const env: EnvConfig = {
  port: parsePort(process.env.PORT),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  shopifyStoreUrl: process.env.SHOPIFY_STORE_URL,
  shopifyAccessToken: process.env.SHOPIFY_ACCESS_TOKEN,
  googleSheetId: process.env.GOOGLE_SHEET_ID,
  smsProviderSecret: process.env.SMS_PROVIDER_SECRET
};
