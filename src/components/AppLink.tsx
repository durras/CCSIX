import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import { navigate } from '@/hooks/useCurrentPath';

type AppLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

export default function AppLink({ to, onClick, children, ...rest }: AppLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    if (to.startsWith('http')) return;
    event.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
