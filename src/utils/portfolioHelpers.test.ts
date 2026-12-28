import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterSkillCategories,
  formatCredentialMeta,
  getActiveSectionId,
  getPreviewFileKind,
} from './portfolioHelpers';
import { SKILL_CATEGORIES } from '../data/profile';
import { CERTIFICATIONS } from '../data/certifications';

test('filterSkillCategories returns all categories for "all" and narrows for specific id', () => {
  assert.equal(filterSkillCategories(SKILL_CATEGORIES, 'all').length, 4);
  const filtered = filterSkillCategories(SKILL_CATEGORIES, 'data-technology');
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].title, 'Data & Technology');
});

test('getActiveSectionId tracks the last section scrolled past offset', () => {
  const sections = [
    { id: 'home', top: 0 },
    { id: 'about', top: 700 },
    { id: 'experience', top: 1400 },
    { id: 'contact', top: 3200 },
  ];
  assert.equal(getActiveSectionId(sections, 0, 120), 'home');
  assert.equal(getActiveSectionId(sections, 600, 120), 'about');
  assert.equal(getActiveSectionId(sections, 1300, 120), 'experience');
  assert.equal(getActiveSectionId(sections, 3500, 120), 'contact');
});

test('getPreviewFileKind detects supported images, PDFs, and rejects unsupported types', () => {
  assert.equal(getPreviewFileKind('cert.pdf', 'application/pdf'), 'pdf');
  assert.equal(getPreviewFileKind('photo.JPG', 'image/jpeg'), 'image');
  assert.equal(getPreviewFileKind('shot.webp', ''), 'image');
  assert.equal(getPreviewFileKind('script.svg', 'image/svg+xml'), 'unsupported');
  assert.equal(getPreviewFileKind('archive.zip', 'application/zip'), 'unsupported');
});

test('formatCredentialMeta includes only present fields without fabricating missing ones', () => {
  assert.equal(
    formatCredentialMeta(CERTIFICATIONS[0]),
    'Wadhwani Foundation · 60 Hours · November 2026',
  );
  assert.equal(formatCredentialMeta(CERTIFICATIONS[1]), '2026');
  assert.equal(formatCredentialMeta(CERTIFICATIONS[5]), '');
});
