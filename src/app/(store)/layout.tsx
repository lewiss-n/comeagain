import { CartProvider } from "@/components/cart";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AgeGate } from "@/components/age-gate";
import { PageView } from "@/components/page-view";
import { DemoBanner } from "@/components/demo-banner";
import { listCategories } from "@/lib/store";
import { site } from "@/lib/config";

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  const categories = listCategories().map(({ name, slug }) => ({ name, slug }));
  return (
    <CartProvider>
      <DemoBanner />
      <Header categories={categories} />
      <main>{children}</main>
      <Footer whatsapp={site.whatsapp} />
      <AgeGate />
      <PageView />
    </CartProvider>
  );
}
