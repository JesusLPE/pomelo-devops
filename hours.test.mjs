import { test } from 'node:test'
import assert from 'node:assert/strict'
import { projectUsage } from './hours.js'

const project = { id: 'interfaces', budget: 8 }
const session = minutes => ({ projectId: project.id, minutes })

test('Una sesión de 120 minutos cambia el uso de 50 % a 75 %', () => {
  const sessions = [session(240)]
  assert.deepEqual(projectUsage(project, sessions), { used: 240, percent: 50 })
  sessions.push(session(120))
  assert.deepEqual(projectUsage(project, sessions), { used: 360, percent: 75 })
})

test('Una hora adicional lleva el uso de 75 % a 88 % por redondeo', () => {
  const sessions = [session(240), session(120), session(60)]
  assert.deepEqual(projectUsage(project, sessions), { used: 420, percent: 88 })
})

test('Las sesiones de otro proyecto no consumen el presupuesto', () => {
  const other = { projectId: 'portal', minutes: 90 }
  assert.deepEqual(projectUsage(project, [other]), { used: 0, percent: 0 })
})

test('El porcentaje puede superar el 100 % si se excede el presupuesto', () => {
  assert.equal(projectUsage(project, [session(480)]).percent, 100)
  assert.equal(projectUsage(project, [session(600)]).percent, 125)
})
