/**
 * The one place the site's max width and horizontal padding are defined.
 * Every page section goes inside one of these.
 */
export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1080px] px-6 ${className}`}>
      {children}
    </div>
  );
}
