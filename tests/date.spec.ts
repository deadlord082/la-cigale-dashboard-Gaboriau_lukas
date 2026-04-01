import { describe, it, expect } from 'vitest'
import { parseDDMMYYYYToISO, parseHHhMMToISOTime, combineToISODateTime } from '../lib/airtable'

describe('date parsing helpers', () => {
  it('parses dd/mm/yyyy to ISO', () => {
    expect(parseDDMMYYYYToISO('01/02/2023')).toBe('2023-02-01')
    expect(parseDDMMYYYYToISO('1/2/2023')).toBe('2023-02-01')
  })

  it('throws on invalid date', () => {
    expect(() => parseDDMMYYYYToISO('2023-02-01')).toThrow()
  })

  it('parses heure formats', () => {
    expect(parseHHhMMToISOTime('09h30')).toBe('09:30')
    expect(parseHHhMMToISOTime('9h5')).toBe('09:05')
    expect(parseHHhMMToISOTime('14:07')).toBe('14:07')
  })

  it('combines date and time to ISO datetime', () => {
    expect(combineToISODateTime('01/02/2023', '09h30')).toBe('2023-02-01T09:30:00')
  })
})
