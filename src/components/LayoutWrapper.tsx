import Navigation from "./Navigation";

interface LayoutWrapperProps {
  children: React.ReactNode;
}

export default function LayoutWrapper({ children }: LayoutWrapperProps) {
  return (
    <main className="min-h-screen bg-[#eee9df] text-neutral-950">
      <Navigation />
      {children}
    </main>
  );
}