export function AnchorButton({
  className,
  href,
  size = "default",
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  size?: "default" | "large";
}) {
  const sizeClasses = {
    default: "py-3 px-6",
    large: "py-4 px-8 text-lg",
  };

  return (
    <a
      href={href}
      className={`rounded-lg font-medium transition-colors 
                   border-2 border-gray-700 hover:bg-[--gray-3]
                   ${sizeClasses[size]}
                  ${className}`}
      {...props}
    />
  );
}
