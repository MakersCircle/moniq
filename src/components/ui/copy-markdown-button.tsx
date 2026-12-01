import { Copy } from 'lucide-react';
import { toast } from 'sonner';
import { useTranslation } from '@/hooks/useTranslation';
import { Button } from './button';

export function CopyMarkdownButton({
  getMarkdown,
  disabled,
  showLabel = false,
}: {
  getMarkdown: () => string;
  disabled?: boolean;
  showLabel?: boolean;
}) {
  const { t } = useTranslation();
  const label = t('common.copyMarkdown');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(getMarkdown());
      toast.success(t('common.markdownCopied'));
    } catch {
      toast.error(t('common.markdownCopyFailed'));
    }
  };

  return (
    <Button
      type="button"
      size="sm"
      variant="outline"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={copy}
      className="h-9 gap-2"
    >
      <Copy className="size-4" />
      <span className={showLabel ? undefined : 'hidden lg:inline'}>{label}</span>
    </Button>
  );
}
