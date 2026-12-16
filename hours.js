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
