import { motion } from 'motion/react';
import { useState } from 'react';

import { filesOf, getTitle, type LibraryFile, type Title } from '@/shared/catalog';
import { access } from '@/shared/content';
import { Book, Button, CheckIcon, cn, ErrorIcon, FileIcon, Spinner } from '@/shared/design-system';
import { libraryItem, libraryList } from '@/shared/motion/tokens';

/** Os arquivos de cada título comprado, agrupados por livro (biblioteca e /thanks). */
export function TitleFiles({
  slugs,
  preparing = false,
  fail = false,
}: {
  slugs: string[];
  preparing?: boolean;
  fail?: boolean;
}) {
  const list = slugs.map(getTitle).filter((t): t is Title => Boolean(t));
  return (
    <div className="flex flex-col gap-10">
      {list.map((t) => (
        <section key={t.slug} aria-labelledby={`lib-${t.slug}`}>
          <div className="flex items-center gap-4">
            <Book title={t} decorative className="w-12 shrink-0" />
            <h2 id={`lib-${t.slug}`} className="display text-h3 text-bg">
              {t.title}
            </h2>
          </div>
          <motion.ul variants={libraryList} initial="hidden" animate="shown" className="mt-4 flex flex-col gap-3">
            {filesOf(t).map((f) => (
              <motion.li key={f.id} variants={libraryItem}>
                {/* O nome da pessoa entra no PDF do livro: é o arquivo que fica "Preparing" (06). */}
                <FileRow file={f} preparing={preparing && f.id === `${t.slug}-pdf`} fail={fail} />
              </motion.li>
            ))}
          </motion.ul>
        </section>
      ))}
    </div>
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
