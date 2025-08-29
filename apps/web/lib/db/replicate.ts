import { RxDatabase, addRxPlugin } from 'rxdb';
import { RxDBReplicationCouchDBPlugin, replicateCouchDB } from 'rxdb/plugins/replication-couchdb';

addRxPlugin(RxDBReplicationCouchDBPlugin);

export async function setupReplication(db: RxDatabase<any>) {
  try {
    const url = process.env.NEXT_PUBLIC_COUCHDB_URL || process.env.COUCHDB_URL || '';
    if (!url) return;
    const itemsDB = `${url}/${process.env.NEXT_PUBLIC_DB_ITEMS || process.env.COUCHDB_DB_ITEMS || 'items'}`;
    const layoutsDB = `${url}/${process.env.NEXT_PUBLIC_DB_LAYOUTS || process.env.COUCHDB_DB_LAYOUTS || 'layouts'}`;
    const settingsDB = `${url}/${process.env.NEXT_PUBLIC_DB_SETTINGS || process.env.COUCHDB_DB_SETTINGS || 'settings'}`;

    replicateCouchDB({
      collection: db.items,
      url: itemsDB,
      push: {},
      pull: {},
      live: true
    });
    replicateCouchDB({
      collection: db.layouts,
      url: layoutsDB,
      push: {},
      pull: {},
      live: true
    });
    replicateCouchDB({
      collection: db.settings,
      url: settingsDB,
      push: {},
      pull: {},
      live: true
    });
  } catch (e) {
    console.warn('Replication not set up (offline or missing plugin):', e);
  }
}
