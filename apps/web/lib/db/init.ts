import { createContext, useContext, useEffect, useState } from 'react';
import { createRxDatabase, RxDatabase, addRxPlugin } from 'rxdb';
import { getRxStoragePouch, addPouchPlugin } from 'rxdb/plugins/pouchdb';
import pouchdbAdapterIdb from 'pouchdb-adapter-idb';
import { RxDBUpdatePlugin } from 'rxdb/plugins/update';
import { ItemRxJsonSchema, LayoutRxJsonSchema, SettingsRxJsonSchema } from './schemas';
import { setupReplication } from './replicate';

addPouchPlugin(pouchdbAdapterIdb);
addRxPlugin(RxDBUpdatePlugin);

type Collections = {
  items: any;
  layouts: any;
  settings: any;
};

type Db = RxDatabase<Collections> | null;
const DbContext = createContext<Db>(null);

export function useRxDb() {
  return useContext(DbContext) as RxDatabase<Collections> | null;
}

export function RxDbProvider({ children }: { children: React.ReactNode }) {
  const [db, setDb] = useState<Db>(null);
  useEffect(() => {
    let closed = false;
    (async () => {
      try {
        const database = await createRxDatabase<Collections>({
          name: 'popvault',
          storage: getRxStoragePouch('idb')
        });

        await database.addCollections({
          items: { schema: ItemRxJsonSchema },
          layouts: { schema: LayoutRxJsonSchema },
          settings: { schema: SettingsRxJsonSchema }
        });
        // replication (non-fatal if CouchDB not available)
        try { await setupReplication(database as any); } catch { /* ignore */ }
        if (!closed) setDb(database);
      } catch (e) {
        console.warn('RxDB init failed, app continues offline-only', e);
        if (!closed) setDb(null);
      }
    })();
    return () => { closed = true; };
  }, []);
  return <DbContext.Provider value={db}>{children}</DbContext.Provider>;
}
