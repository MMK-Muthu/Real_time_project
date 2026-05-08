import { AppHeader } from './AppHeader';

interface PageShellProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function PageShell({ title, subtitle, children }: PageShellProps) {
  return (
    <>
      <AppHeader title={title} subtitle={subtitle} />
      <main className="space-y-6 px-4 py-6 sm:px-6">{children}</main>
    </>
  );
}
