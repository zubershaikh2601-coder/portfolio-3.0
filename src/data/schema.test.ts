import { describe, expect, it } from 'vitest'
import rawCv from '../../cv.json'
import { cvSchema, workSchema } from './schema'

describe('cvSchema', () => {
  it('accepts the cv.json shipped with the repository', () => {
    const result = cvSchema.safeParse(rawCv)

    expect(result.error?.issues).toBeUndefined()
    expect(result.success).toBe(true)
  })

  it('applies defaults for optional collections', () => {
    const parsed = cvSchema.parse({
      basics: { name: 'Tester', label: 'Dev' },
    })

    expect(parsed.work).toEqual([])
    expect(parsed.basics.theme).toBe('red')
  })

  it('treats an empty link as missing', () => {
    const parsed = cvSchema.parse({
      basics: { name: 'Tester', label: 'Dev', url: '' },
    })

    expect(parsed.basics.url).toBeUndefined()
  })

  it('rejects malformed dates', () => {
    const result = workSchema.safeParse({
      name: 'Acme',
      position: 'Dev',
      startDate: '2022/06/01',
    })

    expect(result.success).toBe(false)
  })

  it('rejects removed layout options instead of silently ignoring them', () => {
    const result = cvSchema.safeParse({
      basics: { name: 'Tester', label: 'Dev' },
      pageLayout: 'two',
    })

    expect(result.success).toBe(false)
  })

  it('accepts optional project video and videos reel entries', () => {
    const parsed = cvSchema.parse({
      basics: { name: 'Tester', label: 'Motion Designer' },
      projects: [
        {
          name: 'Showreel',
          description: 'Motion reel collection.',
          video: '/media/reel.mp4',
          videos: [
            { url: 'https://example.com/reel-01.mp4', title: 'Reel 01' },
          ],
        },
      ],
    })

    expect(parsed.projects[0]?.video).toBe('/media/reel.mp4')
    expect(parsed.projects[0]?.videos).toHaveLength(1)
  })
})
