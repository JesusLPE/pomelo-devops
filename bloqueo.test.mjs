import { test } from 'node:test'
import assert from 'node:assert/strict'
import { projectUsage } from './hours.js'

test('Fallo controlado: comprobar el bloqueo de produccion', () => {
  const project = { id: 'demo', budget: 8 }
  const sessions = [{ projectId: 'demo', minutes: 360 }]
  assert.equal(projectUsage(project, sessions).percent, 76)
})
