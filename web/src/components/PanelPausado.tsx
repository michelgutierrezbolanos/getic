/**
 * Aviso mientras el panel del supervisor está apagado (PANEL_SUPERVISOR_ACTIVO = false).
 * Se apagó el 2026-11-26 porque bajaba todos los reportes cada 25 s y rebasaba el
 * egress gratis de Supabase.
 */
export default function PanelPausado() {
  return (
    <main style={{ maxWidth: 520, margin: "64px auto", padding: "0 16px", textAlign: "center" }}>
      <h2 style={{ marginBottom: 8 }}>Panel del supervisor en pausa</h2>
      <p style={{ color: "#6b7280", lineHeight: 1.5 }}>
        Está desactivado por ahora para no rebasar el consumo gratis de la base de datos. Los ingenieros siguen
        trabajando normal desde la app.
      </p>
    </main>
  );
}
