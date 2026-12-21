const htmlEscapes: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/** Escapa caracteres HTML para poder insertar texto plano con `set:html`. */
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => htmlEscapes[char]);
}

/**
 * Renderiza texto plano permitiendo negritas con la sintaxis `**texto**`.
 * El HTML se escapa antes de convertir los marcadores, así que el contenido
 * solo puede producir `<strong>` y nunca etiquetas arbitrarias.
 */
export function renderInline(value: string | null | undefined): string {
  if (!value) return '';

  return escapeHtml(value).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}
