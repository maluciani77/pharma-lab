import { PortalShell } from "@/components/portal/PortalShell";
import { CarritoProvider } from "@/components/portal/Carrito";
import { cuentaActual } from "@/lib/repos/cuenta";

export default async function PortalAppLayout({ children }: LayoutProps<"/portal">) {
  const { cuenta, demo } = await cuentaActual();

  return (
    <CarritoProvider descuento={cuenta.descuento}>
      <PortalShell cuenta={cuenta} demo={demo}>
        {children}
      </PortalShell>
    </CarritoProvider>
  );
}
