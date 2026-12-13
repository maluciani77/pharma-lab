import { Badge } from "@/components/ui/Badge";
import { estadoPedidoLabel, type EstadoPedido } from "@/lib/data/portal";

const tonos: Record<EstadoPedido, "ok" | "wait" | "neutral" | "brand"> = {
  borrador: "neutral",
  recibido: "neutral",
  "en-elaboracion": "wait",
  "control-calidad": "wait",
  despachado: "brand",
  entregado: "ok",
};

export function EstadoBadge({ estado }: { estado: EstadoPedido }) {
  return <Badge tone={tonos[estado]}>{estadoPedidoLabel[estado]}</Badge>;
}
