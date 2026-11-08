// Registered company details (from the 2026 company profile), used by the legal pages.
export const COMPANY_LEGAL = {
  name: 'Công ty TNHH A.U.L Tropical Land',
  englishName: 'A.U.L Tropical Land Company Limited',
  taxCode: '0402216760',
  headOffice: '189 Phó Đức Chính, Phường An Hải, Thành phố Đà Nẵng',
  phones: '0903 500 253 – 0905 717 553',
  email: 'AULTropicalland@gmail.com',
  website: 'https://aultropicalland.vn',
}

// Rendered in order: paragraphs, bulleted items, then an optional closing note.
export interface LegalSection { heading: string; paragraphs?: string[]; items?: string[]; note?: string }
export interface LegalDocument { title: string; intro: string; updatedAt: string; sections: LegalSection[] }
