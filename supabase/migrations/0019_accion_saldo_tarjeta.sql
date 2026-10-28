-- Nueva acción del bot: consultar en Getic el saldo y bloqueo de la tarjeta de gasolina
-- (botón "Consultar saldo" de la app, igual que "consulta saldo targeta" en Getic).
-- El bot guarda el resultado en inicio_getic.datos.gas.saldo. Aplicar después de 0018.
alter table public.acciones_bot drop constraint if exists acciones_bot_accion_check;
alter table public.acciones_bot add constraint acciones_bot_accion_check
  check (accion in (
    'tomar', 'confirmar', 'llegada', 'cierre', 'comentario',
    'clasificar', 'checada', 'solicitud', 'evidencia_gas', 'leer_tarjetas',
    'saldo_tarjeta'
  ));
