import { API_BASE_URL, STORAGE_KEYS } from '@/lib/constants';
import { filenameFromDisposition } from '@/lib/downloadProforma';

/**
 * Descarga un archivo del backend respetando el nombre que manda el servidor
 * en `Content-Disposition` (que ya describe el filtro aplicado).
 */
export async function descargarArchivo(path: string, fallback: string): Promise<void> {
  const token =
    typeof window !== 'undefined' ? sessionStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN) : null;
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    credentials: 'include',
  });
  if (!res.ok) throw new Error('No se pudo descargar');

  const nombre = filenameFromDisposition(res.headers.get('Content-Disposition'), fallback);
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = nombre;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
