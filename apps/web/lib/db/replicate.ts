import { getDatabase } from './init'

export async function setupReplication() {
  const database = await getDatabase()
  const couchUrl = process.env.COUCHDB_URL || 'http://admin:adminpass@localhost:5984'
  
  try {
    // Replicate items collection
    if (process.env.COUCHDB_DB_ITEMS) {
      await database.items.syncCouchDB({
        remote: `${couchUrl}/${process.env.COUCHDB_DB_ITEMS}`,
        waitForLeadership: false,
        direction: {
          pull: true,
          push: true,
        },
      })
    }

    // Replicate layouts collection
    if (process.env.COUCHDB_DB_LAYOUTS) {
      await database.layouts.syncCouchDB({
        remote: `${couchUrl}/${process.env.COUCHDB_DB_LAYOUTS}`,
        waitForLeadership: false,
        direction: {
          pull: true,
          push: true,
        },
      })
    }

    // Replicate settings collection
    if (process.env.COUCHDB_DB_SETTINGS) {
      await database.settings.syncCouchDB({
        remote: `${couchUrl}/${process.env.COUCHDB_DB_SETTINGS}`,
        waitForLeadership: false,
        direction: {
          pull: true,
          push: true,
        },
      })
    }

    console.log('CouchDB replication setup complete')
  } catch (error) {
    console.warn('CouchDB replication failed (continuing offline):', error)
  }
}

export async function createCouchDatabases() {
  const couchUrl = process.env.COUCHDB_URL || 'http://admin:adminpass@localhost:5984'
  
  const databases = [
    process.env.COUCHDB_DB_ITEMS,
    process.env.COUCHDB_DB_LAYOUTS,
    process.env.COUCHDB_DB_SETTINGS,
  ].filter(Boolean)

  for (const dbName of databases) {
    try {
      const response = await fetch(`${couchUrl}/${dbName}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
      })
      
      if (response.ok) {
        console.log(`Created CouchDB database: ${dbName}`)
      } else if (response.status === 412) {
        console.log(`CouchDB database already exists: ${dbName}`)
      } else {
        console.warn(`Failed to create CouchDB database ${dbName}:`, response.status)
      }
    } catch (error) {
      console.warn(`Could not create CouchDB database ${dbName}:`, error)
    }
  }
}