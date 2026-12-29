import { expect, it } from 'vitest'
import { filterWorksheets, type SavedWorksheet } from '../src/lib/library'

const item = (id: string, title: string, topic: string, subject: SavedWorksheet['subject']): SavedWorksheet => ({
  id, title, topic, subject, grade: 'Primary 4', difficulty: 'Easy', question_count: 3, created_at: '2026-01-01T00:00:00Z',
})
const items = [
  item('1', 'Working with Fractions', 'Fractions', 'Mathematics'),
  item('2', 'How Plants Make Food', 'Photosynthesis', 'Science'),
  item('3', 'Plants and Fractions', '100% review', 'Science'),
]
const ids = (search: string, subject: SavedWorksheet['subject'] | '' = '') =>
  filterWorksheets(items, search, subject).map(({ id }) => id)

it('searches titles and topics, ignoring case and word order', () => {
  expect(ids('')).toEqual(['1', '2', '3'])
  expect(ids('  photoSYNTHESIS ')).toEqual(['2'])
  expect(ids('fractions plants')).toEqual(['3'])
  expect(ids('100%')).toEqual(['3'])
})

it('combines the search with the subject filter', () => {
  expect(ids('fractions', 'Science')).toEqual(['3'])
  expect(ids('fractions', 'English')).toEqual([])
})
