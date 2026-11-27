import type { ProjectRecord } from './types'
import { asset } from '@/data/site'

export interface ProjectReel {
  url: string
  title: string
}

/** Resolve unique playable reel entries for a project, preserving display order. */
export function getProjectReels(project: ProjectRecord): ProjectReel[] {
  const items: ProjectReel[] = []
  const seen = new Set<string>()

  const push = (rawUrl: string | undefined, title?: string) => {
    if (!rawUrl)
      return
    const resolved = asset(rawUrl)
    if (seen.has(resolved))
      return
    seen.add(resolved)
    items.push({
      url: resolved,
      title: title ?? `${project.name} / ${String(items.length + 1).padStart(2, '0')}`,
    })
  }

  push(project.video, project.name)
  for (const entry of project.videos ?? [])
    push(entry.url, entry.title)

  return items
}
