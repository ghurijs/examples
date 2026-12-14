import { AppConfig, tryGetContext } from '@ghuri/core'
import * as admin from './admin'
import { registerFakeEmbeddings } from './fake-embedding'
import * as migrations from './migrations'
import * as models from './models'
import * as tasks from './tasks'
import * as vectors from './vectors'

export class KnowledgeConfig extends AppConfig {
  name = 'knowledge'
  verboseName = 'Knowledge base'
  path = import.meta.dirname
  models = models
  migrations = migrations
  admin = admin
  tasks = tasks
  modules = { vectors }

  ready() {
    // Offline embeddings for development (EMBEDDING_MODEL=fake:agentdesk); never in production.
    if (tryGetContext()?.settings.DEBUG) registerFakeEmbeddings()
  }
}
