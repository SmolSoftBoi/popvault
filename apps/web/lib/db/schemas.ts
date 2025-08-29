import { z } from 'zod'

export const ItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  series: z.string().optional(),
  number: z.string().optional(),
  images: z.array(z.string()).default([]),
  glbUrl: z.string(),
  usdzUrl: z.string().optional(),
  tags: z.array(z.string()).default([]),
  createdAt: z.string(),
  updatedAt: z.string(),
})

export const LayoutSchema = z.object({
  id: z.string(),
  gridId: z.string(),
  order: z.array(z.string()),
  updatedAt: z.string(),
})

export const SettingsSchema = z.object({
  id: z.literal('settings'),
  kioskEnabled: z.boolean().default(false),
  kioskPin: z.string().default('1234'),
  theme: z.string().optional(),
  lastSync: z.string().optional(),
})

export type Item = z.infer<typeof ItemSchema>
export type Layout = z.infer<typeof LayoutSchema>
export type Settings = z.infer<typeof SettingsSchema>

export const rxdbSchemas = {
  items: {
    version: 0,
    primaryKey: 'id',
    type: 'object',
    properties: {
      id: {
        type: 'string',
        primary: true,
      },
      title: {
        type: 'string',
      },
      series: {
        type: 'string',
      },
      number: {
        type: 'string',
      },
      images: {
        type: 'array',
        items: {
          type: 'string',
        },
      },
      glbUrl: {
        type: 'string',
      },
      usdzUrl: {
        type: 'string',
      },
      tags: {
        type: 'array',
        items: {
          type: 'string',
        },
      },
      createdAt: {
        type: 'string',
      },
      updatedAt: {
        type: 'string',
      },
    },
    required: ['id', 'title', 'glbUrl', 'createdAt', 'updatedAt'],
  },
  layouts: {
    version: 0,
    primaryKey: 'id',
    type: 'object',
    properties: {
      id: {
        type: 'string',
        primary: true,
      },
      gridId: {
        type: 'string',
      },
      order: {
        type: 'array',
        items: {
          type: 'string',
        },
      },
      updatedAt: {
        type: 'string',
      },
    },
    required: ['id', 'gridId', 'order', 'updatedAt'],
  },
  settings: {
    version: 0,
    primaryKey: 'id',
    type: 'object',
    properties: {
      id: {
        type: 'string',
        primary: true,
      },
      kioskEnabled: {
        type: 'boolean',
      },
      kioskPin: {
        type: 'string',
      },
      theme: {
        type: 'string',
      },
      lastSync: {
        type: 'string',
      },
    },
    required: ['id'],
  },
}