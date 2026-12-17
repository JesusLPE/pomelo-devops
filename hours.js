// El presupuesto se expresa en horas y cada sesión se registra en minutos.
export function sessionsForProject(sessions, projectId) {
  return sessions.filter(session => session.projectId === projectId)
}

export function projectUsage(project, sessions) {
  const used = sessionsForProject(sessions, project.id)
    .reduce((sum, session) => sum + session.minutes, 0)
  const percent = Math.round(100 * used / (60 * project.budget))
  return { used, percent }
}

// Usamos los minutos reales para no confundir un 100 % redondeado con el límite.
export function budgetStatus(used, budgetHours) {
  const budget = Math.round(budgetHours * 60)
  const remaining = budget - used
  if (remaining < 0) return { remaining, state: 'over' }
  if (remaining === 0) return { remaining, state: 'full' }
  return { remaining, state: used * 100 >= budget * 80 ? 'warning' : 'normal' }
}
