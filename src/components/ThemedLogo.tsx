import Image from "next/image";

interface Props {
  alt: string;
  className?: string;
  priority?: boolean;
  /* Footer and other always-dark surfaces. */
  alwaysDark?: boolean;
}

/* The mark in navy on light themes and in a light tint on dark ones, so both halves stay visible. */
export function ThemedLogo({ alt, className = "", priority, alwaysDark }: Props) {
  const common = { width: 38, height: 28, priority } as const;
  if (alwaysDark) return <Image src="/logo-dark.svg" alt={alt} className={className} {...common} />;
  return (
    <>
      <Image src="/logo.svg" alt={alt} className={`${className} dark:hidden`} {...common} />
      <Image src="/logo-dark.svg" alt="" aria-hidden="true" className={`${className} hidden dark:block`} {...common} />
    </>
  );
}
