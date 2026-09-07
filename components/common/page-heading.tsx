type PageHeadingProps = {
  children: React.ReactNode;
};

export function PageHeading({ children }: PageHeadingProps) {
  return <h1 className="text-2xl font-bold">{children}</h1>;
}
