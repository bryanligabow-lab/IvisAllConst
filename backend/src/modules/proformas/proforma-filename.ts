/**
 * Nombre del archivo al exportar una proforma. Incluye el número y lo que el
 * usuario puso en "Proyecto" (projectLabel o el nombre del proyecto enlazado).
 * Ej: Proforma 001-046 - Bastion Popular.pdf
 */
import { attachmentHeader } from '../../shared/utils/attachment.util';

export function buildAttachment(
  p: { number: string; projectLabel?: string | null; project?: { name: string } | null },
  ext: 'pdf' | 'xlsx',
): string {
  const proyecto = (p.projectLabel || p.project?.name || '').trim();
  const base = proyecto ? `Proforma ${p.number} - ${proyecto}` : `Proforma ${p.number}`;
  return attachmentHeader(base, ext, `Proforma ${p.number}`);
}
