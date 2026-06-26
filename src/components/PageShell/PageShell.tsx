import React from 'react';

type PageShellProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
};

export function ContentSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-[var(--foreground)]">{title}</h2>
      <div className="space-y-4 text-slate-600 leading-relaxed">{children}</div>
    </section>
  );
}

export default function PageShell({ title, description, children }: PageShellProps) {
  return (
    <div className="w-full bg-[var(--background)]">
      <div className="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-black text-[var(--foreground)] mb-3">{title}</h1>
          {description && <p className="text-slate-500 text-lg leading-relaxed">{description}</p>}
        </div>
        <div className="space-y-10">{children}</div>
      </div>
    </div>
  );
}
