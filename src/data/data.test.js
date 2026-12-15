import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { objects, homeSelection, featuredSelection, labPresets, getLogbook, walkmanStory, periodOf } from './objects.js'
import { photoCredits, creditFor } from './credits.js'
import { en } from '../content/en.js'

const publicImages = join(process.cwd(), 'public', 'images')

describe('seed data', () => {
  it('has 40 objects, each with written alt text and a known period', () => {
    expect(objects).toHaveLength(40)
    for (const object of objects) {
      expect(en.objectAlt[object.image], object.id).toBeTruthy()
      expect(object.period, object.id).not.toBeNull()
    }
  })

  it('resolves every id used by the home page, the featured selection and the Lab', () => {
    expect(homeSelection.every(Boolean)).toBe(true)
    expect(homeSelection).toHaveLength(6)
    expect(featuredSelection.objects.every(Boolean)).toBe(true)
    expect(labPresets.every((preset) => preset.object)).toBe(true)
    expect(getLogbook('walkman-tps-l2').related.length).toBe(4)
  })

  it('has a complete Logbook for the Walkman, PlayStation 2, Nintendo DS and iPod classic', () => {
    const full = objects.filter((object) => object.hasFullLogbook)
    expect(full.map((o) => o.id)).toEqual(['walkman-tps-l2', 'playstation-2', 'nintendo-ds', 'ipod-classic'])
    for (const object of full) {
      const logbook = getLogbook(object.id)
      expect(object.altImage, object.id).toBeTruthy()
      expect(logbook.context, object.id).toHaveLength(3)
      expect(logbook.related, object.id).toHaveLength(4)
      expect(logbook.figure.caption, object.id).toBeTruthy()
      for (const part of ['specifications', 'originalUses', 'preservation', 'modelTimeline']) {
        expect(logbook[part].length, `${object.id} ${part}`).toBeGreaterThan(2)
      }
      expect(logbook.sample.condition.level, object.id).toBeLessThanOrEqual(5)
      expect(logbook.sample.repairLog.length, object.id).toBeGreaterThan(0)
      expect(logbook.sample.objectTimeline.length, object.id).toBeGreaterThan(0)
      expect(logbook.sample.memory, object.id).toBeTruthy()
    }
    expect(getLogbook('game-boy')).toBeNull()
  })

  it('puts each year in its period, from the 1963 cassette to the 2010s', () => {
    expect(periodOf({ year: 1963 })).toBe('70s')
    expect(periodOf({ year: 2009 })).toBe('00s')
    expect(periodOf({ year: 2010 })).toBe('10s')
    expect(periodOf({ year: 2019 })).toBe('10s')
  })

  it('gives every object its own id and an accession number that matches its year', () => {
    expect(new Set(objects.map((o) => o.id)).size).toBe(objects.length)
    objects.forEach((object, index) => {
      expect(object.accession, object.id).toBe(`RLK·${object.year}·${String(index + 1).padStart(3, '0')}`)
    })
  })

  it('names a source for every device added after the first 18', () => {
    const sources = readFileSync(join(process.cwd(), 'docs', 'SOURCES.md'), 'utf8')
    for (const object of objects.slice(18)) {
      const line = sources.split('\n').find((row) => row.includes(`(\`${object.id}\`)`))
      expect(line, object.id).toMatch(/https:\/\//)
    }
  })
})

describe('photographs', () => {
  it('credits every image used by the data, and every credited file exists', () => {
    const used = new Set(objects.map((o) => o.image))
    objects.forEach((o) => o.altImage && used.add(o.altImage))
    used.add(featuredSelection.photo)
    walkmanStory.forEach((c) => c.photo && used.add(c.photo))
    objects.forEach((o) => o.hasFullLogbook && used.add(getLogbook(o.id).figure.src))

    for (const file of used) expect(creditFor(file), file).not.toBeNull()
    for (const credit of photoCredits) {
      expect(existsSync(join(publicImages, credit.file)), credit.file).toBe(true)
      expect(credit.source).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/)
      expect(en.objectAlt[credit.file], credit.file).toBeTruthy()
    }
  })
})
