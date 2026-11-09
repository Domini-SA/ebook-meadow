import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';

import { useMonthTag } from '@/features/home/sections/Hero';
import { access, DEMO_EMAIL, tag, type LibraryFile } from '@/shared/content';
import {
  Book,
  Button,
  ButtonLink,
  CheckIcon,
  cn,
  container,
  ErrorIcon,
  Eyebrow,
  Field,
  FileIcon,
  PlantTag,
  Spinner,
} from '@/shared/design-system';
import { cascade, cascadeItem, duration, easing, libraryItem, libraryList } from '@/shared/motion/tokens';
import { Link, navigate, useLocation } from '@/shared/router';

import { clearSession, readSession, writeSession, type Session } from './session';

type View = 'signIn' | 'sent' | 'expired' | 'pending' | 'library';

/**
 * /access (06): entrar com o e-mail da compra (link mágico, sem senha) e a biblioteca.
 * Demonstração por URL: ?token=demo · ?token=expired · ?order=pending · ?files=preparing · ?download=fail.
 */
export function AccessPage() {
  const { search } = useLocation();
  const [, setSignedOut] = useState(0);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const token = search.get('token');
  const pending = search.get('order') === 'pending';

  // Link mágico válido: abre a sessão e tira o token da URL.
  useEffect(() => {
    if (token !== 'demo') return;
    writeSession(sentTo ?? readSession()?.email ?? DEMO_EMAIL);
    navigate('/access', { replace: true });
  }, [token, sentTo]);

  const current = readSession();
  let view: View = 'signIn';
  if (token === 'expired') view = 'expired';
  else if (pending) view = 'pending';
  else if (current) view = 'library';
  else if (sentTo) view = 'sent';

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={view}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: duration.fast } }}
      >
        {view === 'signIn' && <SignIn onSent={setSentTo} />}
        {view === 'sent' && (
          <Split title={access.sent.title} body={<p role="status">{access.sent.body}</p>}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/access?token=demo" variant="dark">
                {access.sent.demo}
              </ButtonLink>
              <Button variant="outline" onClick={() => setSentTo(null)}>
                {access.sent.other}
              </Button>
            </div>
          </Split>
        )}
        {view === 'expired' && (
          <Split title={access.expired.title} body={<p role="status">{access.expired.body}</p>}>
            <ButtonLink href="/access" variant="dark" className="mt-8">
              {access.expired.cta}
            </ButtonLink>
          </Split>
        )}
        {view === 'pending' && <Pending />}
        {view === 'library' && current && (
          <Library
            session={current}
            preparing={search.get('files') === 'preparing'}
            fail={search.get('download') === 'fail'}
            onSignOut={() => {
              clearSession();
              setSentTo(null);
              setSignedOut((n) => n + 1);
            }}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}

/** Duas colunas (06): bloco verde com o ebook | conteúdo no claro. 390: só o conteúdo, botão em largura total. */
function Split({ title, body, children }: { title: string; body: ReactNode; children?: ReactNode }) {
  return (
    <main id="content" className="grid min-h-[calc(100svh-5rem)] md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
      <div className="hidden flex-col justify-between bg-bg p-10 text-muted-inverse md:flex lg:pl-[max(3rem,calc(50vw-40rem))]">
        <Book className="mt-10 w-[min(16rem,70%)] -rotate-2" />
        <p className="mt-10 text-body-s">{access.signIn.asideNote}</p>
      </div>
      <motion.div
        className="on-light flex items-center bg-bg-light px-5 py-12 md:px-12 lg:pr-[max(3rem,calc(50vw-40rem))] lg:pl-20"
        variants={cascade}
        initial="hidden"
        animate="shown"
      >
        <div className="w-full max-w-[30rem]">
          <motion.div variants={cascadeItem}>
            <Eyebrow light>{access.eyebrow}</Eyebrow>
          </motion.div>
          <motion.h1 variants={cascadeItem} className="mt-3 display text-h1 text-bg">
            {title}
          </motion.h1>
          <motion.div variants={cascadeItem} className="mt-4 text-body-l text-muted">
            {body}
          </motion.div>
          {children && <motion.div variants={cascadeItem}>{children}</motion.div>}
        </div>
      </motion.div>
    </main>
  );
}

function SignIn({ onSent }: { onSent: (email: string) => void }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError(access.signIn.error);
      input.current?.focus();
      return;
    }
    setSending(true);
    // Mesma resposta para e-mail com ou sem compra: não revela quem comprou.
    window.setTimeout(() => onSent(email.trim()), 900);
  }

  return (
    <Split title={access.signIn.title} body={<p>{access.signIn.body}</p>}>
      <form noValidate onSubmit={submit} className="mt-8">
        <Field
          inputRef={input}
          label={access.signIn.label}
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder={access.signIn.placeholder}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError('');
          }}
          readOnly={sending}
          hint={access.signIn.hint}
          error={error}
        />
        <Button type="submit" variant="dark" loading={sending} className="mt-5 w-full">
          {sending ? access.signIn.sending : access.signIn.submit}
        </Button>
        <p className="mt-5 text-body-s text-muted">{access.signIn.help}</p>
        <Link
          href="/"
          className="mt-4 inline-flex min-h-11 items-center text-body-s font-bold text-bg underline-offset-4 hover:underline"
        >
          {access.signIn.notYet}
        </Link>
      </form>
    </Split>
  );
}

// Demonstração: depois de 8 s o pagamento "confirma" e a biblioteca abre.
function Pending() {
  useEffect(() => {
    const t = window.setTimeout(() => {
      writeSession(readSession()?.email ?? DEMO_EMAIL);
      navigate('/access', { replace: true });
    }, 8_000);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <Split
      title={access.pending.title}
      body={
        <>
          <p role="status">{access.pending.body}</p>
          <p className="mt-5 flex items-center gap-3 text-body-s">
            <Spinner className="text-bg" />
            {access.pending.checking}
          </p>
        </>
      }
    />
  );
}

/** Os dois primeiros arquivos levam o nome da pessoa no PDF: são os que ficam "Preparing" (06). */
const PREPARED = new Set(['almanac-pdf', 'calendar']);

function Library({
  session,
  onSignOut,
  preparing: preparingAtStart,
  fail,
}: {
  session: Session;
  onSignOut: () => void;
  preparing: boolean;
  fail: boolean;
}) {
  const [preparing, setPreparing] = useState(preparingAtStart);
  useEffect(() => {
    if (!preparing) return;
    const t = window.setTimeout(() => setPreparing(false), 6_000);
    return () => window.clearTimeout(t);
  }, [preparing]);
  const month = useMonthTag(0);

  return (
    <main id="content" className="on-light bg-bg-light">
      <div className="bg-bg text-ink-inverse">
        <div className={cn(container, 'flex min-h-14 flex-wrap items-center justify-end gap-x-5')}>
          <span className="text-body-s text-muted-inverse">{session.email}</span>
          <button
            type="button"
            onClick={onSignOut}
            className="min-h-11 text-body-m font-semibold underline-offset-4 hover:underline"
          >
            {access.library.signOut}
          </button>
        </div>
      </div>
      <div
        className={cn(
          container,
          'grid gap-10 pt-10 pb-20 md:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:gap-16',
        )}
      >
        <div>
          <motion.div variants={cascade} initial="hidden" animate="shown">
            <motion.div variants={cascadeItem}>
              <Eyebrow light>{access.library.order}</Eyebrow>
            </motion.div>
            <motion.h1 variants={cascadeItem} className="mt-3 display text-h1 text-bg">
              {access.library.title}
            </motion.h1>
            <motion.p variants={cascadeItem} className="mt-4 max-w-[46rem] text-body-l text-muted">
              {preparing ? access.library.preparingBody : access.library.body}
            </motion.p>
          </motion.div>

          <AnimatePresence initial={false}>
            {preparing && (
              <motion.p
                role="status"
                className="mt-6 flex items-center gap-3 overflow-hidden rounded-md border border-border-strong bg-surface-light px-4 py-3 text-body-s"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: duration.base, ease: easing.standard }}
              >
                <Spinner className="text-bg" />
                {access.library.preparingNote}
              </motion.p>
            )}
          </AnimatePresence>

          <motion.ul variants={libraryList} initial="hidden" animate="shown" className="mt-6 flex flex-col gap-3">
            {access.library.files.map((f) => (
              <motion.li key={f.id} variants={libraryItem}>
                <FileRow file={f} preparing={preparing && PREPARED.has(f.id)} fail={fail} />
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <aside
          aria-labelledby="month-aside"
          className="self-start rounded-lg bg-bg p-6 text-ink-inverse md:p-8 lg:mt-24"
        >
          <h2 id="month-aside" className="label text-primary">
            {access.library.asideEyebrow}
          </h2>
          <PlantTag eyebrow={tag.sowThisMonth} line={month.line} className="mt-4 w-full" />
          <p className="mt-5 text-body-m text-muted-inverse">{access.library.asideBody}</p>
          <ButtonLink href="/samples/zone-7-calendar.pdf" download variant="secondary" className="mt-6 w-full">
            {access.library.asideCta}
          </ButtonLink>
        </aside>
      </div>
    </main>
  );
}

type Status = 'idle' | 'starting' | 'done' | 'failed';

/** Library file (07): pronto (Download) ou preparando (barra + "Preparing"). O botão volta sozinho, sem recarregar. */
function FileRow({ file, preparing, fail }: { file: LibraryFile; preparing: boolean; fail: boolean }) {
  const [status, setStatus] = useState<Status>('idle');
  const run = () => {
    if (status === 'starting') return;
    setStatus('starting');
    window.setTimeout(() => setStatus(fail ? 'failed' : 'done'), 1000);
  };
  const label = {
    idle: access.library.download,
    starting: access.library.starting,
    done: access.library.done,
    failed: access.library.retry,
  }[status];

  return (
    <div className="rounded-lg border border-border bg-surface-light p-4 md:p-5">
      <div className="flex flex-wrap items-center gap-4">
        <span
          aria-hidden
          className={cn(
            'inline-flex size-14 shrink-0 items-center justify-center rounded-md',
            preparing ? 'bg-disabled text-disabled-ink' : 'bg-bg text-ink-inverse',
          )}
        >
          <FileIcon className="size-6" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-h4 font-bold">{file.name}</h3>
          <p className="text-body-s text-muted">{preparing ? access.library.preparingMeta : file.meta}</p>
          {preparing && (
            <span aria-hidden className="mt-2 block h-1 w-full overflow-hidden rounded-pill bg-border">
              <motion.span
                className="block h-full w-1/2 rounded-pill bg-bg"
                initial={{ width: '15%' }}
                animate={{ width: '85%' }}
                transition={{ duration: 6, ease: 'linear' }}
              />
            </span>
          )}
        </div>
        {preparing ? (
          <p className="flex items-center gap-2 text-body-m text-muted">
            <Spinner />
            {access.library.preparing}
          </p>
        ) : (
          <Button
            variant="dark"
            size="sm"
            onClick={run}
            loading={status === 'starting'}
            aria-label={`${access.library.downloadA11y(file.name, file.meta)}${status !== 'idle' ? ` — ${label}` : ''}`}
            className={cn('w-full min-w-[9rem] sm:w-auto', status === 'failed' && 'bg-error hover:bg-error')}
          >
            {status === 'done' && <CheckIcon className="size-4" />}
            {status === 'failed' && <ErrorIcon className="size-4" />}
            {label}
          </Button>
        )}
      </div>
      {status === 'failed' && (
        <p role="alert" className="mt-3 text-body-s text-error">
          {access.library.failNote}
        </p>
      )}
    </div>
  );
}
