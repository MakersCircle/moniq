import { lazy, Suspense, useState } from 'react';
import { BookOpen, CircleHelp, FileClock, Keyboard, Layers, Menu, Route } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useParams, Navigate, Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { MDXProvider } from '@mdx-js/react';
import { version } from '../../../package.json';

const docs = import.meta.glob('/src/docs/**/*.mdx');

// Create a map of lazy components once, outside the component to avoid re-creation on render
const lazyDocs = Object.fromEntries(
  Object.entries(docs).map(([path, loader]) => {
    // Transform "/src/docs/getting-started.mdx" -> "getting-started"
    const key = path.replace(/^\/src\/docs\//, '').replace(/\.mdx$/, '');
    return [
      key,
      lazy(loader as () => Promise<{ default: React.ComponentType<Record<string, unknown>> }>),
    ];
  })
);

/**
 * Custom link component for MDX to handle SPA navigation.
 * Translates Markdown-style links (.mdx) into app routes.
 */
function MdxLink({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = (e: React.MouseEvent) => {
    // Skip external links, fragments, and empty hrefs
    const isInternal =
      href && !href.startsWith('http') && !href.startsWith('//') && !href.startsWith('#');
    if (isInternal) {
      e.preventDefault();

      // Resolve relative path against current location's directory
      const pathParts = location.pathname.split('/');
      // If the last part is empty (trailing slash), remove it to find the true parent
      if (pathParts[pathParts.length - 1] === '') pathParts.pop();
      // Remove the current page to get the directory
      pathParts.pop();
      const baseDir = pathParts.join('/') + '/';

      const resolvedUrl = new URL(href, window.location.origin + baseDir);

      // Clean up the path for our routing system
      let target = resolvedUrl.pathname;
      target = target.replace(/\.mdx$/, '').replace(/\/index$/, '');

      navigate(target);
    }
  };

  return (
    <a href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}

const mdxComponents = {
  a: MdxLink,
};

const DOC_ITEMS = [
  { title: 'Getting Started', slug: 'getting-started', icon: BookOpen },
  { title: 'Keyboard Shortcuts', slug: 'keyboard-shortcuts', icon: Keyboard },
  { title: 'FAQ', slug: 'faq', icon: CircleHelp },
  { title: 'Handling Scenarios', slug: 'scenarios', icon: Route },
  { title: 'Architecture', slug: 'architecture', icon: Layers },
  { title: 'Changelog', slug: 'changelog', icon: FileClock },
];

function DocsNavigation({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Documentation" className="space-y-1">
      {DOC_ITEMS.map(item => (
        <NavLink
          key={item.slug}
          to={`/docs/${item.slug}`}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              'flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-ring md:min-h-9',
              isActive
                ? 'bg-primary/10 text-primary'
                : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
            )
          }
        >
          <item.icon className="size-4 shrink-0" aria-hidden="true" />
          {item.title}
        </NavLink>
      ))}
    </nav>
  );
}

function DocsBrand() {
  return (
    <img
      src="/moniq-wordmark.svg"
      alt="Moniq"
      className="h-6 w-auto max-w-full object-contain brightness-[.4] dark:brightness-100"
    />
  );
}

function DocsVersion({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="mt-auto border-t border-border px-3 pt-3">
      <Link
        to="/docs/changelog"
        onClick={onNavigate}
        aria-label={`Version ${version}, view changelog`}
        className="inline-block font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        v{version}
      </Link>
    </div>
  );
}

export default function DocsPage() {
  const params = useParams();
  const [contentsOpen, setContentsOpen] = useState(false);
  const slug = params['*'] || '';

  // If no slug, redirect to first doc
  if (!slug) {
    return <Navigate to="/docs/getting-started" replace />;
  }

  const DocComponent = lazyDocs[slug] || lazyDocs[`${slug}/index`] || null;

  return (
    <div className="flex flex-col gap-2 md:flex-row md:items-start md:gap-8 lg:gap-12">
      <div className="flex min-w-0 items-center gap-1 border-b border-border pb-1 md:hidden">
        <Sheet open={contentsOpen} onOpenChange={setContentsOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Contents"
              className="-ml-3 size-11 shrink-0"
            >
              <Menu className="size-5" aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            aria-describedby={undefined}
            className="flex max-w-xs flex-col overflow-y-auto px-3 pb-4 pt-5 data-[state=open]:duration-300 data-[state=closed]:duration-200 motion-reduce:animate-none"
            overlayClassName="duration-200 motion-reduce:animate-none"
          >
            <div className="px-3 pr-8">
              <DocsBrand />
              <SheetTitle className="mt-3 text-sm">Documentation</SheetTitle>
            </div>
            <DocsNavigation onNavigate={() => setContentsOpen(false)} />
            <DocsVersion onNavigate={() => setContentsOpen(false)} />
          </SheetContent>
        </Sheet>
        <span className="truncate text-sm text-muted-foreground">
          {DOC_ITEMS.find(item => item.slug === slug)?.title}
        </span>
      </div>

      <aside className="sticky top-8 hidden h-[calc(var(--app-viewport-height)-10rem)] min-h-96 w-48 shrink-0 flex-col gap-4 border-r border-border pr-5 md:flex lg:w-56">
        <div className="px-3">
          <DocsBrand />
          <p className="mt-3 text-sm font-semibold text-foreground">Documentation</p>
        </div>
        <DocsNavigation />
        <DocsVersion />
      </aside>

      {/* Main Content */}
      <main className="flex-1 max-w-3xl min-w-0">
        <div
          className="prose prose-zinc dark:prose-invert max-w-none
          prose-headings:scroll-mt-20 prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-foreground
          prose-h1:mt-0 prose-h1:mb-5 prose-h1:text-3xl md:prose-h1:mb-8 md:prose-h1:text-4xl
          prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4 prose-h2:border-b prose-h2:pb-2 prose-h2:border-border/50
          prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
          prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:mb-6
          prose-li:text-muted-foreground prose-li:mb-2
          prose-strong:text-foreground prose-strong:font-semibold
          prose-code:text-primary prose-code:bg-primary/10 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none
          prose-pre:bg-card prose-pre:border prose-pre:border-border/50 prose-pre:rounded-xl prose-pre:p-4
          "
        >
          <Suspense
            fallback={
              <div className="space-y-8 animate-pulse">
                <div className="h-10 w-2/3 bg-zinc-800 rounded" />
                <div className="space-y-3">
                  <div className="h-4 w-full bg-zinc-800/50 rounded" />
                  <div className="h-4 w-full bg-zinc-800/50 rounded" />
                  <div className="h-4 w-3/4 bg-zinc-800/50 rounded" />
                </div>
              </div>
            }
          >
            <MDXProvider components={mdxComponents}>
              {DocComponent ? (
                <DocComponent components={mdxComponents} />
              ) : (
                <div className="text-center py-20">
                  <h1 className="text-2xl font-bold mb-4">Doc not found</h1>
                  <p className="text-muted-foreground">
                    The page you're looking for doesn't exist.
                  </p>
                  <NavLink
                    to="/docs/getting-started"
                    className="text-primary hover:underline mt-4 inline-block"
                  >
                    Go to Getting Started
                  </NavLink>
                </div>
              )}
            </MDXProvider>
          </Suspense>
        </div>
      </main>
    </div>
  );
}
