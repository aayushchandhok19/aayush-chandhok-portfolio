import type { SkillCategory } from '../data/profile';
import type { CertificationItem } from '../data/certifications';

export function filterSkillCategories(
  categories: SkillCategory[],
  activeCategoryId: string,
): SkillCategory[] {
  if (activeCategoryId === 'all') {
    return categories;
  }
  return categories.filter((category) => category.id === activeCategoryId);
}

export interface SectionPosition {
  id: string;
  top: number;
}

export function getActiveSectionId(
  sections: SectionPosition[],
  scrollTop: number,
  offset = 140,
): string {
  if (sections.length === 0) {
    return 'home';
  }
  const threshold = scrollTop + offset;
  let activeId = sections[0].id;
  for (const section of sections) {
    if (section.top <= threshold) {
      activeId = section.id;
    } else {
      break;
    }
  }
  return activeId;
}

export type PreviewFileKind = 'image' | 'pdf' | 'unsupported';

const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp']);

export function getPreviewFileKind(
  fileName: string,
  mimeType: string,
): PreviewFileKind {
  const normalizedMime = mimeType.toLowerCase().trim();
  const lowerName = fileName.toLowerCase().trim();

  if (normalizedMime === 'application/pdf' || lowerName.endsWith('.pdf')) {
    return 'pdf';
  }
  if (
    normalizedMime === 'image/png' ||
    normalizedMime === 'image/jpeg' ||
    normalizedMime === 'image/webp'
  ) {
    return 'image';
  }
  for (const ext of IMAGE_EXTENSIONS) {
    if (lowerName.endsWith(ext)) {
      return 'image';
    }
  }
  return 'unsupported';
}

export function formatCredentialMeta(cert: CertificationItem): string {
  const parts: string[] = [];
  if (cert.organisation) {
    parts.push(cert.organisation);
  }
  if (cert.duration) {
    parts.push(cert.duration);
  }
  if (cert.date) {
    parts.push(cert.date);
  }
  return parts.join(' · ');
}
