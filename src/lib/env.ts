import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().optional(),
  NEXT_PUBLIC_SITE_URL: z.string().url().default("https://tipsntricks.ae"),
  SUPPLIER_MODE: z.enum(["mock", "xml"]).default("mock"),
  XML_SUPPLIER_BASE_URL: z.string().optional(),
  XML_SUPPLIER_USERNAME: z.string().optional(),
  XML_SUPPLIER_PASSWORD: z.string().optional(),
  WHATSAPP_NUMBER: z.string().optional(),
  CONTACT_EMAIL: z.email().optional(),
});

export const env = envSchema.parse({
  DATABASE_URL: process.env.DATABASE_URL,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  SUPPLIER_MODE: process.env.SUPPLIER_MODE,
  XML_SUPPLIER_BASE_URL: process.env.XML_SUPPLIER_BASE_URL,
  XML_SUPPLIER_USERNAME: process.env.XML_SUPPLIER_USERNAME,
  XML_SUPPLIER_PASSWORD: process.env.XML_SUPPLIER_PASSWORD,
  WHATSAPP_NUMBER: process.env.WHATSAPP_NUMBER,
  CONTACT_EMAIL: process.env.CONTACT_EMAIL,
});
