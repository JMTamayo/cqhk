export function PageHeader({ title }: { title: string }) {
  return (
    <header>
      <h1 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl 2xl:text-5xl">
        {title}
      </h1>
    </header>
  );
}
