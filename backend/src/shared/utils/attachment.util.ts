/**
 * Cabecera `Content-Disposition` para descargar un archivo.
 *
 * Los encabezados HTTP no viajan en UTF-8: si el nombre lleva tildes o un
 * "·" (como "Cheques pendientes · Creacom · Guayaquil"), el navegador lo lee
 * como latin-1 y el archivo baja con basura en el nombre. Por eso se mandan
 * las dos formas que define el RFC 6266: un `filename` ASCII de respaldo para
 * los navegadores viejos y un `filename*` en UTF-8 con el nombre de verdad.
 */

// Marcas diacríticas combinantes (tildes) — se quitan para el respaldo ASCII.
const DIACRITICOS = /[̀-ͯ]/g;
// Caracteres que Windows y macOS no aceptan en un nombre de archivo.
const INVALIDOS = /[\\/:*?"<>|\r\n]+/g;

/** Deja el nombre usable como archivo (sin los caracteres que el sistema rechaza). */
export function limpiarNombreArchivo(nombre: string): string {
  return nombre.replace(INVALIDOS, ' ').replace(/\s+/g, ' ').trim();
}

export function attachmentHeader(nombre: string, ext: string, respaldo = 'archivo'): string {
  const limpio = limpiarNombreArchivo(nombre) || respaldo;
  const ascii =
    limpio
      .normalize('NFKD')
      .replace(DIACRITICOS, '')
      .replace(/[^\x20-\x7E]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim() || respaldo;
  return `attachment; filename="${ascii}.${ext}"; filename*=UTF-8''${encodeURIComponent(limpio)}.${ext}`;
}
