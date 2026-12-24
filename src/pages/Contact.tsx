import { ArrowUpRight, Check, ChevronDown, Send } from 'lucide-react'
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'

import { ActionLink, CtaBand, FacebookIcon, InstagramIcon, SectionLabel } from '../components/Ui'
import { CONTACT, SITE } from '../data'
import { cx, postJson, useDocumentTitle } from '../lib/hooks'
import { validateContact, type FieldErrors } from '../shared/validation'

type FieldKey = 'name' | 'email' | 'topic' | 'message'
const FIELD_ORDER: FieldKey[] = ['name', 'email', 'topic', 'message']

export function ContactPage() {
  useDocumentTitle('Contact')
  const [form, setForm] = useState({ name: '', email: '', topic: CONTACT.topics[0], message: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [reference, setReference] = useState('')
  const [serverError, setServerError] = useState<string>()

  const refs = {
    name: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    topic: useRef<HTMLSelectElement>(null),
    message: useRef<HTMLTextAreaElement>(null),
  }
  const successRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (status === 'sent') successRef.current?.focus()
  }, [status])

  const set = (key: FieldKey) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const focusFirstError = (found: FieldErrors) => {
    const first = FIELD_ORDER.find((key) => found[key])
    if (first) refs[first].current?.focus()
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const found = validateContact(form)
    setErrors(found)
    if (Object.keys(found).length) {
      focusFirstError(found)
      return
    }
    setStatus('sending')
    setServerError(undefined)
    const res = await postJson<{ reference: string }>('/api/contact', form)
    if (res.ok) {
      setReference(res.data.reference)
      setStatus('sent')
    } else {
      setStatus('idle')
      const fieldErrors = res.fieldErrors ?? {}
      setErrors(fieldErrors)
      setServerError(res.error)
      focusFirstError(fieldErrors)
    }
  }

  return (
    <>
      <section className="border-b-[1.5px] border-espresso/12">
        <div className="container-page grid gap-10 pt-10 pb-12 md:pt-16 md:pb-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
          <div>
            <SectionLabel>Contact</SectionLabel>
            <h1 className="mt-4 font-display text-[clamp(3rem,1.4rem+5.6vw,5.6rem)] leading-[0.92] font-extrabold tracking-[-0.03em] text-espresso lowercase">
              Say <span className="text-orange-ink">hello.</span>
            </h1>
            <p className="mt-5 max-w-[480px] text-[16.5px] leading-[1.75] text-muted">{CONTACT.body}</p>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-card border-[1.5px] border-espresso/15 bg-shell p-4 transition-colors hover:border-espresso"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-[12px] bg-orange text-espresso">
                  <InstagramIcon className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-espresso">Instagram · @beanoscafe</span>
                  <span className="block text-[13px] text-muted">Fastest for today's hours and new menu drops.</span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 text-espresso/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </a>

              <a
                href={SITE.facebook}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-card border-[1.5px] border-espresso/15 bg-shell p-4 transition-colors hover:border-espresso"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-[12px] bg-espresso text-cream">
                  <FacebookIcon className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-espresso">Facebook · /beanoscafe</span>
                  <span className="block text-[13px] text-muted">Branch news, openings and community updates.</span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 text-espresso/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </a>

              <div className="flex flex-col gap-4 rounded-card border-[1.5px] border-espresso/15 bg-peach p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-display text-[21px] leading-tight font-extrabold text-espresso">Craving it now?</p>
                  <p className="mt-0.5 text-[13px] text-cocoa">Order delivery through our partners.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <ActionLink href={SITE.talabat} variant="primary" size="sm">
                    Talabat
                  </ActionLink>
                  <ActionLink href={SITE.elmenus} variant="outline" size="sm">
                    Elmenus
                  </ActionLink>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-panel border-2 border-espresso bg-shell p-5 shadow-hard md:p-8">
            {status === 'sent' ? (
              <div ref={successRef} tabIndex={-1} role="status" className="flex h-full min-h-[420px] flex-col items-center justify-center text-center focus:outline-none">
                <span className="grid size-16 place-items-center rounded-[16px] bg-orange text-espresso">
                  <Check className="size-7" aria-hidden />
                </span>
                <h2 className="mt-5 font-display text-[32px] leading-tight font-extrabold text-espresso lowercase">Message received.</h2>
                <p className="mt-3 max-w-[360px] text-[15px] leading-relaxed text-muted">
                  Thanks, {form.name.trim().split(' ')[0]}. Your reference is <span className="font-semibold text-espresso">{reference}</span>. We will get back to you at {form.email}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle')
                    setForm({ name: '', email: '', topic: CONTACT.topics[0], message: '' })
                    setErrors({})
                  }}
                  className="btn btn-outline btn-md mt-7"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate aria-busy={status === 'sending'} className="flex flex-col gap-5">
                <div>
                  <h2 className="font-display text-[30px] leading-tight font-extrabold text-espresso lowercase">Send us a note</h2>
                  <p className="mt-1.5 text-[14px] text-muted">Tell us what you need and where you are writing from.</p>
                </div>

                {Object.keys(errors).length > 0 && (
                  <p role="alert" className="rounded-[12px] border-2 border-orange-deep bg-peach px-4 py-3 text-[13.5px] font-medium text-espresso">
                    Please check the highlighted fields.
                  </p>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block text-[13.5px] font-semibold text-espresso">
                      Your name
                    </label>
                    <input
                      ref={refs.name}
                      id="c-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Nour Hassan"
                      value={form.name}
                      onChange={set('name')}
                      aria-invalid={errors.name ? true : undefined}
                      aria-describedby={errors.name ? 'c-name-err' : undefined}
                      className={cx('field h-12', errors.name && 'border-orange-deep')}
                    />
                    {errors.name && (
                      <p id="c-name-err" className="mt-1.5 text-[12.5px] font-medium text-orange-ink">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="c-email" className="mb-1.5 block text-[13.5px] font-semibold text-espresso">
                      Email address
                    </label>
                    <input
                      ref={refs.email}
                      id="c-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={set('email')}
                      aria-invalid={errors.email ? true : undefined}
                      aria-describedby={errors.email ? 'c-email-err' : undefined}
                      className={cx('field h-12', errors.email && 'border-orange-deep')}
                    />
                    {errors.email && (
                      <p id="c-email-err" className="mt-1.5 text-[12.5px] font-medium text-orange-ink">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="c-topic" className="mb-1.5 block text-[13.5px] font-semibold text-espresso">
                    What is it about?
                  </label>
                  <div className="relative">
                    <select ref={refs.topic} id="c-topic" value={form.topic} onChange={set('topic')} className={cx('field h-12 appearance-none pr-11', errors.topic && 'border-orange-deep')} aria-invalid={errors.topic ? true : undefined} aria-describedby={errors.topic ? 'c-topic-err' : undefined}>
                      {CONTACT.topics.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" aria-hidden />
                  </div>
                  {errors.topic && (
                    <p id="c-topic-err" className="mt-1.5 text-[12.5px] font-medium text-orange-ink">
                      {errors.topic}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="c-message" className="mb-1.5 block text-[13.5px] font-semibold text-espresso">
                    Your message
                  </label>
                  <textarea
                    ref={refs.message}
                    id="c-message"
                    rows={5}
                    placeholder="Tell us a little about it…"
                    value={form.message}
                    onChange={set('message')}
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={errors.message ? 'c-message-err' : undefined}
                    className={cx('field resize-none', errors.message && 'border-orange-deep')}
                  />
                  {errors.message && (
                    <p id="c-message-err" className="mt-1.5 text-[12.5px] font-medium text-orange-ink">
                      {errors.message}
                    </p>
                  )}
                </div>

                {serverError && (
                  <p role="alert" className="rounded-[12px] border-2 border-orange-deep bg-peach px-4 py-3 text-[13.5px] font-medium text-espresso">
                    {serverError}
                  </p>
                )}

                <button type="submit" disabled={status === 'sending'} className="btn btn-primary btn-lg w-full sm:w-auto sm:self-start">
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                  <Send className="size-4" aria-hidden />
                </button>
                <p className="text-[12px] leading-relaxed text-muted">{CONTACT.note}</p>
              </form>
            )}
          </div>
        </div>
      </section>

      <CtaBand title="Come by for a cup." body="Find the Beano's closest to you, or order delivery to your door." />
    </>
  )
}
