import { z } from 'zod';

export const ItemSchemaZ = z.object({
  id: z.string(),
  title: z.string(),
  series: z.string().optional(),
  number: z.string().optional(),
  images: z.array(z.string()),
  glbUrl: z.string(),
  usdzUrl: z.string().optional(),
  tags: z.array(z.string()).default([]),
  createdAt: z.string(),
  updatedAt: z.string()
});

export const LayoutSchemaZ = z.object({
  id: z.string(),
  gridId: z.string(),
  order: z.array(z.string()),
  updatedAt: z.string()
});

export const SettingsSchemaZ = z.object({
  id: z.literal('settings'),
  kioskEnabled: z.boolean().default(false),
  kioskPin: z.string().default('1234'),
  theme: z.string().optional(),
  lastSync: z.string().optional()
});

export type ItemDoc = z.infer<typeof ItemSchemaZ>;
export type LayoutDoc = z.infer<typeof LayoutSchemaZ>;
export type SettingsDoc = z.infer<typeof SettingsSchemaZ>;

export const ItemRxJsonSchema = {
  title: 'items schema',
  version: 0,
  primaryKey: 'id',
  type: 'object',
  properties: {
    id: { type: 'string' },
    title: { type: 'string' },
    series: { type: 'string' },
    number: { type: 'string' },
    images: { type: 'array', items: { type: 'string' } },
    glbUrl: { type: 'string' },
    usdzUrl: { type: 'string' },
    tags: { type: 'array', items: { type: 'string' } },
    createdAt: { type: 'string' },
    updatedAt: { type: 'string' }
  },
  required: ['id', 'title', 'images', 'glbUrl', 'createdAt', 'updatedAt'],
  indexes: ['title', ['series', 'number']]
} as const;

export const LayoutRxJsonSchema = {
  title: 'layouts schema',
  version: 0,
  primaryKey: 'id',
  type: 'object',
  properties: {
    id: { type: 'string' },
    gridId: { type: 'string' },
    order: { type: 'array', items: { type: 'string' } },
    updatedAt: { type: 'string' }
  },
  required: ['id', 'gridId', 'order', 'updatedAt']
} as const;

export const SettingsRxJsonSchema = {
  title: 'settings schema',
  version: 0,
  primaryKey: 'id',
  type: 'object',
  properties: {
    id: { type: 'string' },
    kioskEnabled: { type: 'boolean' },
    kioskPin: { type: 'string' },
    theme: { type: 'string' },
    lastSync: { type: 'string' }
  },
  required: ['id', 'kioskEnabled', 'kioskPin']
} as const;
