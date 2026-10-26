/**
 * Conversaciones de demostración de cada agente (consola de la sección Agentes).
 * Tipos: 'in' (entrante, persona) · 'out' (saliente, agente) · 'evento' (sistema).
 * Ejemplos ilustrativos; no son datos de clientes reales.
 */

export const conversaciones = {
  'inmobiliario-prospectos': [
    { tipo: 'in', texto: 'Hola, vi la casa de 3 recámaras en Lomas del Valle. ¿Sigue disponible?' },
    { tipo: 'out', texto: 'Hola, gracias por escribir. Sí, la unidad A-104 sigue disponible: 3 recámaras, 142 m², $4,180,000. ¿Le gustaría agendar una visita?' },
    { tipo: 'in', texto: 'Sí, ¿puedo ir mañana a las 11?' },
    { tipo: 'evento', texto: 'Regla HOT-01 · visita en menos de 48 h → escalar a asesor' },
    { tipo: 'out', texto: 'Perfecto. Queda mañana a las 11:00 con Mariana, su asesora. Le envío la ubicación por aquí.' },
    { tipo: 'evento', texto: 'Prospecto calificado · prioridad alta · asignado a Mariana R.' },
  ],
  'fiscal-riesgos': [
    { tipo: 'evento', texto: 'Lote recibido · 48 facturas de proveedores' },
    { tipo: 'out', texto: 'Procesé 48 facturas. 45 coinciden con sus órdenes de compra.' },
    { tipo: 'out', texto: '3 requieren revisión: 2 con RFC distinto al registrado y 1 con importe 18% arriba de lo pactado.' },
    { tipo: 'in', texto: 'Muéstrame la del importe.' },
    { tipo: 'out', texto: 'Factura F-2291 de Insumos del Norte: $84,960 contra $72,000 pactados. La dejo en su bandeja.' },
    { tipo: 'evento', texto: 'Excepción enviada a revisión humana · riesgo alto' },
  ],
  'operacion-manual': [
    { tipo: 'in', texto: '¿Cuántos días de vacaciones le tocan a alguien con 3 años?' },
    { tipo: 'out', texto: 'Según la política RH-04, con 3 años de antigüedad corresponden 16 días hábiles.' },
    { tipo: 'in', texto: '¿Y si los quiere tomar en diciembre?' },
    { tipo: 'out', texto: 'En diciembre se necesita aprobación del jefe directo con 30 días de anticipación (RH-04, sección 3).' },
    { tipo: 'evento', texto: 'Respuesta citada · RH-04 v2024 · resuelta sin escalar' },
  ],
  'seguimiento-desviaciones': [
    { tipo: 'evento', texto: 'Corte diario · 07:00' },
    { tipo: 'out', texto: 'Obra Torre 2: avance real 61% contra 68% planeado. Desviación de 7 puntos.' },
    { tipo: 'out', texto: 'La causa principal es la entrega de acero: 9 días de retraso sobre el programa.' },
    { tipo: 'in', texto: '¿A quién se le avisó?' },
    { tipo: 'out', texto: 'A Jorge Lara, residente de obra, con el reporte del proveedor adjunto.' },
    { tipo: 'evento', texto: 'Alerta enviada · responsable notificado · seguimiento en 48 h' },
  ],
};
