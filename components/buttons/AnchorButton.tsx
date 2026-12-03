export function AnchorButton({
  className,
  href,
  size = "default",
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  size?: "default" | "large";
}) {
  const sizeClasses = {
    default: "py-2 px-4",
    large: "py-3 px-6 text-lg",
  };

  return (
    <a
      href={href}
      className={`rounded-lg font-medium transition-colors 
                   border-2 border-gray-700
                   ${sizeClasses[size]}
                  ${className}`}
      {...props}
    />
  );
}
