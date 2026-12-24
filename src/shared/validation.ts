// Validation shared by the forms (instant feedback) and the Worker (the
// authority). Each validator returns field -> message; empty means valid.

import { CONTACT } from '../data'

export type FieldErrors = Record<string, string>

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export function validateContact(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  if (str(input.name).length < 2) errors.name = 'Enter your name.'
  else if (str(input.name).length > 80) errors.name = 'Keep your name under 80 characters.'
  if (!EMAIL.test(str(input.email))) errors.email = 'Enter a valid email address.'
  if (!CONTACT.topics.includes(str(input.topic))) errors.topic = 'Choose a topic.'
  const message = str(input.message)
  if (message.length < 10) errors.message = 'Tell us a little more (at least 10 characters).'
  else if (message.length > 2000) errors.message = 'Keep your message under 2,000 characters.'
  return errors
}

export function validateSubscribe(input: Record<string, unknown>): FieldErrors {
  return EMAIL.test(str(input.email)) ? {} : { email: 'Enter a valid email address.' }
}
