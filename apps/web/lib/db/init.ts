import { createRxDatabase } from 'rxdb'
import { getRxStoragePouch, addPouchPlugin } from 'rxdb/plugins/pouchdb'
import { addReplicationCouchDbPlugin } from 'rxdb/plugins/replication-couchdb'
import { rxdbSchemas } from './schemas'
import type { Item, Layout, Settings } from './schemas'

// Add PouchDB plugins
addPouchPlugin(require('pouchdb-adapter-idb'))

// Add replication plugin
addReplicationCouchDbPlugin()

export interface PopVaultDatabase {
  items: any
  layouts: any
  settings: any
}

let db: PopVaultDatabase | null = null

export async function initDatabase(): Promise<PopVaultDatabase> {
  if (db) return db

  const database = await createRxDatabase<PopVaultDatabase>({
    name: 'popvault',
    storage: getRxStoragePouch('idb'),
    ignoreDuplicate: true,
  })

  // Create collections
  await database.addCollections({
    items: {
      schema: rxdbSchemas.items,
    },
    layouts: {
      schema: rxdbSchemas.layouts,
    },
    settings: {
      schema: rxdbSchemas.settings,
    },
  })

  // Seed demo data if no items exist
  const itemCount = await database.items.count().exec()
  if (itemCount === 0) {
    await seedDemoData(database)
  }

  db = database
  return database
}

async function seedDemoData(database: PopVaultDatabase) {
  const demoItem: Item = {
    id: 'demo-1',
    title: 'Demo Cube',
    series: 'Demo Series',
    number: '001',
    images: [],
    glbUrl: '/models/demo.glb',
    tags: ['demo', 'cube'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  await database.items.insert(demoItem)

  // Create default layout
  const defaultLayout: Layout = {
    id: 'default',
    gridId: 'main',
    order: [demoItem.id],
    updatedAt: new Date().toISOString(),
  }

  await database.layouts.insert(defaultLayout)

  // Create default settings
  const defaultSettings: Settings = {
    id: 'settings',
    kioskEnabled: false,
    kioskPin: process.env.NEXT_PUBLIC_KIOSK_PIN || '1234',
  }

  await database.settings.insert(defaultSettings)
}

export async function getDatabase(): Promise<PopVaultDatabase> {
  if (!db) {
    return initDatabase()
  }
  return db
}

export async function getItemById(id: string): Promise<Item | null> {
  const database = await getDatabase()
  const item = await database.items.findOne({ selector: { id } }).exec()
  return item ? item.toJSON() : null
}

export async function getAllItems(): Promise<Item[]> {
  const database = await getDatabase()
  const items = await database.items.find().exec()
  return items.map(item => item.toJSON())
}

export async function getLayout(gridId: string): Promise<Layout | null> {
  const database = await getDatabase()
  const layout = await database.layouts.findOne({ selector: { gridId } }).exec()
  return layout ? layout.toJSON() : null
}

export async function updateLayout(gridId: string, order: string[]): Promise<void> {
  const database = await getDatabase()
  const existing = await database.layouts.findOne({ selector: { gridId } }).exec()
  
  if (existing) {
    await existing.patch({
      order,
      updatedAt: new Date().toISOString(),
    })
  } else {
    await database.layouts.insert({
      id: `layout-${Date.now()}`,
      gridId,
      order,
      updatedAt: new Date().toISOString(),
    })
  }
}