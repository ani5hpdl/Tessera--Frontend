// Shared by login, register and forget-password. Each page controls its own design.
export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}