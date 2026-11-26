import { redirect } from "next/navigation";
import SupervisorShell from "@/components/SupervisorShell";
import PanelPausado from "@/components/PanelPausado";
import MapaSupervisor from "@/components/MapaSupervisor";
import { sesionActual } from "@/lib/sesion";
import { datosPanel, PANEL_SUPERVISOR_ACTIVO, rolActual } from "@/lib/supervisor";

export const dynamic = "force-dynamic";

export default async function MapaPage() {
  if ((await rolActual()) !== "supervisor") redirect("/");
  const { nombre } = await sesionActual();
  if (!PANEL_SUPERVISOR_ACTIVO) {
    return (
      <SupervisorShell nombre={nombre}>
        <PanelPausado />
      </SupervisorShell>
    );
  }
  const { activos } = await datosPanel();
  return (
    <SupervisorShell nombre={nombre}>
      <MapaSupervisor activos={activos} />
    </SupervisorShell>
  );
}
