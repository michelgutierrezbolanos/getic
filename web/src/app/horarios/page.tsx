import { redirect } from "next/navigation";
import SupervisorShell from "@/components/SupervisorShell";
import PanelPausado from "@/components/PanelPausado";
import HorariosSupervisor from "@/components/HorariosSupervisor";
import { sesionActual } from "@/lib/sesion";
import { datosHorarios, PANEL_SUPERVISOR_ACTIVO, rolActual } from "@/lib/supervisor";

export const dynamic = "force-dynamic";

export default async function HorariosPage() {
  if ((await rolActual()) !== "supervisor") redirect("/");
  const { nombre } = await sesionActual();
  if (!PANEL_SUPERVISOR_ACTIVO) {
    return (
      <SupervisorShell nombre={nombre}>
        <PanelPausado />
      </SupervisorShell>
    );
  }
  const datos = await datosHorarios();
  return (
    <SupervisorShell nombre={nombre}>
      <HorariosSupervisor semana={datos.semana} ingenieros={datos.ingenieros} />
    </SupervisorShell>
  );
}
