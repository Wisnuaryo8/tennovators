import { AppShell } from "@/components/shell/AppShell";

export default function OperatorLayout({ children }: LayoutProps<"/operator">) {
  return <AppShell role="operator">{children}</AppShell>;
}
