// Run once (safe to repeat): node scripts/migrate-to-lovable-schema.js
const mongoose = require('mongoose');
const Project = require('../models/project.model');
const Setting = require('../models/setting.model');

// Embedded public portfolio snapshot: migration must work inside the backend container.
const projects = [
  {
    "id": "nguyen-tat-thanh-commercial",
    "title": "Nguyen Tat Thanh Commercial Complex",
    "titleVi": "Tổ Hợp Thương Mại Dịch Vụ Nguyễn Tất Thành",
    "category": "Architecture",
    "year": "2024",
    "location": "Da Nang, Vietnam",
    "client": "Private Developer",
    "area": "15,000 m²",
    "grade": "Grade II",
    "thumbnail": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80",
      "https://images.unsplash.com/photo-1565008576549-57569a49371d?w=1200&q=80",
      "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=1200&q=80"
    ],
    "description": "A mixed-use development integrating retail, office, and hospitality spaces with contemporary tropical architecture. The project emphasizes natural ventilation and sustainable design principles.",
    "descriptionVi": "Dự án phát triển hỗn hợp kết hợp không gian bán lẻ, văn phòng và dịch vụ với kiến trúc nhiệt đới đương đại. Dự án nhấn mạnh thông gió tự nhiên và nguyên tắc thiết kế bền vững.",
    "challenge": "Design a high-density commercial complex that maintains human scale and integrates seamlessly with the urban fabric while meeting strict zoning requirements.",
    "solution": "Created a stepped massing strategy with terraced gardens, ensuring natural light penetration to lower levels and providing multiple public gathering spaces. BIM coordination ensured precise integration of all building systems.",
    "specifications": [
      {
        "label": "Total Floor Area",
        "value": "15,000 m²"
      },
      {
        "label": "Building Height",
        "value": "12 floors"
      },
      {
        "label": "Construction Grade",
        "value": "Grade II"
      },
      {
        "label": "Completion Date",
        "value": "Q4 2024"
      },
      {
        "label": "BIM Software",
        "value": "Revit 2024"
      },
      {
        "label": "Visualization",
        "value": "D5 Render Pro"
      }
    ],
    "features": [
      "Full BIM coordination across all disciplines",
      "Green building certification target (LEED Gold)",
      "Integrated rainwater harvesting system",
      "Smart building management system",
      "Public art integration"
    ]
  },
  {
    "id": "binh-ky-market-master-plan",
    "title": "Binh Ky Market Master Plan",
    "titleVi": "Quy Hoạch Tổng Mặt Bằng Chợ Bình Kỳ",
    "category": "Urban",
    "year": "2024",
    "location": "Binh Duong, Vietnam",
    "client": "Municipal Government",
    "area": "45,000 m²",
    "grade": "Grade I",
    "thumbnail": "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=80",
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200&q=80",
      "https://images.unsplash.com/photo-1464146072230-91cabc968266?w=1200&q=80"
    ],
    "description": "Comprehensive urban renewal project transforming a traditional market into a modern commercial hub while preserving cultural heritage and community character.",
    "descriptionVi": "Dự án đổi mới đô thị toàn diện biến chợ truyền thống thành trung tâm thương mại hiện đại trong khi vẫn bảo tồn di sản văn hóa và đặc trưng cộng đồng.",
    "challenge": "Balance modernization needs with heritage preservation, accommodate diverse stakeholder interests, and ensure economic viability while maintaining social equity.",
    "solution": "Developed a phased master plan with mixed-use zoning, pedestrian-priority circulation, and flexible market spaces. Used participatory planning methods to engage local vendors and residents.",
    "specifications": [
      {
        "label": "Site Area",
        "value": "45,000 m²"
      },
      {
        "label": "Project Grade",
        "value": "Grade I"
      },
      {
        "label": "Planning Horizon",
        "value": "2024-2034"
      },
      {
        "label": "Land Use Mix",
        "value": "Commercial 60%, Residential 25%, Public 15%"
      },
      {
        "label": "Design Software",
        "value": "Revit + GIS Integration"
      },
      {
        "label": "Stakeholders Engaged",
        "value": "500+ vendors and residents"
      }
    ],
    "features": [
      "Heritage-sensitive design approach",
      "Multi-modal transportation hub",
      "Green infrastructure network",
      "Community facilities integration",
      "Economic development strategy"
    ]
  },
  {
    "id": "hoa-vang-memorial",
    "title": "Hoa Vang Memorial Restoration",
    "titleVi": "Tôn Tạo Đài Tưởng Niệm Liệt Sỹ Hoà Vang",
    "category": "Landscape",
    "year": "2023",
    "location": "Da Nang, Vietnam",
    "client": "Department of Culture and Sports",
    "area": "8,500 m²",
    "grade": "Grade II",
    "thumbnail": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
      "https://images.unsplash.com/photo-1585128792160-e68a3340d625?w=1200&q=80",
      "https://images.unsplash.com/photo-1604357209793-fca5dca89f97?w=1200&q=80"
    ],
    "description": "Sensitive restoration and enhancement of a historic war memorial, creating contemplative landscapes that honor sacrifice while providing community gathering spaces.",
    "descriptionVi": "Phục hồi và nâng cao nhạy cảm của đài tưởng niệm chiến tranh lịch sử, tạo ra cảnh quan trầm tư vinh danh sự hy sinh đồng thời cung cấp không gian tụ họp cộng đồng.",
    "challenge": "Restore deteriorated memorial structures and landscapes while respecting historical significance and creating meaningful spaces for remembrance and education.",
    "solution": "Carefully documented existing conditions, restored original features using traditional techniques, and introduced new native plantings and accessible pathways that enhance the contemplative character.",
    "specifications": [
      {
        "label": "Site Area",
        "value": "8,500 m²"
      },
      {
        "label": "Monument Grade",
        "value": "Grade II Heritage"
      },
      {
        "label": "Completion",
        "value": "June 2023"
      },
      {
        "label": "Native Species",
        "value": "25 species"
      },
      {
        "label": "Hardscape",
        "value": "Natural stone, traditional materials"
      },
      {
        "label": "Lighting Design",
        "value": "Subtle memorial illumination"
      }
    ],
    "features": [
      "Heritage restoration and conservation",
      "Native tropical landscape design",
      "Universal accessibility improvements",
      "Interpretive elements and signage",
      "Sustainable maintenance plan"
    ]
  },
  {
    "id": "phuong-trang-competition",
    "title": "Phuong Trang Design Competition",
    "titleVi": "Thi Tuyển Phương Trang",
    "category": "Architecture",
    "year": "2023",
    "location": "Ho Chi Minh City, Vietnam",
    "client": "Phuong Trang Group",
    "area": "22,000 m²",
    "grade": "Grade I",
    "thumbnail": "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
      "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=1200&q=80"
    ],
    "description": "Award-winning competition entry for a landmark transportation hub combining bus terminal, commercial spaces, and green architecture principles.",
    "descriptionVi": "Đề xuất cuộc thi giành giải thưởng cho trung tâm giao thông mang tính bước ngoặt kết hợp bến xe buýt, không gian thương mại và nguyên tắc kiến trúc xanh.",
    "challenge": "Design a high-capacity transit facility that serves as both functional infrastructure and iconic gateway, while addressing tropical climate challenges.",
    "solution": "Proposed a flowing canopy structure with integrated photovoltaics, natural ventilation systems, and multi-level circulation that separates pedestrian and vehicle flows efficiently.",
    "specifications": [
      {
        "label": "Gross Floor Area",
        "value": "22,000 m²"
      },
      {
        "label": "Daily Capacity",
        "value": "15,000 passengers"
      },
      {
        "label": "Construction Grade",
        "value": "Grade I"
      },
      {
        "label": "Bus Bays",
        "value": "48 departure bays"
      },
      {
        "label": "Retail Space",
        "value": "3,500 m²"
      },
      {
        "label": "Competition Result",
        "value": "2nd Place Award"
      }
    ],
    "features": [
      "Integrated solar power system (500kW)",
      "Natural ventilation and daylighting",
      "Rainwater collection and reuse",
      "Rooftop green spaces",
      "Smart wayfinding system"
    ]
  },
  {
    "id": "riverside-residential",
    "title": "Riverside Residential Complex",
    "titleVi": "Khu Dân Cư Ven Sông",
    "category": "Architecture",
    "year": "2024",
    "location": "Can Tho, Vietnam",
    "client": "Real Estate Developer",
    "area": "35,000 m²",
    "grade": "Grade III",
    "thumbnail": "https://images.unsplash.com/photo-1565008576549-57569a49371d?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1565008576549-57569a49371d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80"
    ],
    "description": "Sustainable waterfront residential development featuring modern tropical architecture, extensive green spaces, and community amenities along the Mekong Delta.",
    "descriptionVi": "Dự án phát triển khu dân cư bền vững ven sông với kiến trúc nhiệt đới hiện đại, không gian xanh rộng lớn và tiện ích cộng đồng dọc đồng bằng sông Cửu Long.",
    "challenge": "Create flood-resilient housing that maximizes river views and natural ventilation while meeting affordability targets for middle-income families.",
    "solution": "Designed elevated structures with open ground floors for parking and flood mitigation, optimized unit layouts for cross-ventilation, and created shared amenities to reduce per-unit costs.",
    "specifications": [
      {
        "label": "Total Units",
        "value": "420 apartments"
      },
      {
        "label": "Building Blocks",
        "value": "6 towers (12-15 floors)"
      },
      {
        "label": "Construction Grade",
        "value": "Grade III"
      },
      {
        "label": "Green Space Ratio",
        "value": "35%"
      },
      {
        "label": "Completion",
        "value": "Q2 2025"
      },
      {
        "label": "Certifications",
        "value": "Green Mark Certified"
      }
    ],
    "features": [
      "Flood-resilient design (elevated +3.5m)",
      "100% natural ventilation in common areas",
      "Solar water heating systems",
      "Community center and riverside promenade",
      "Children's playground and fitness facilities"
    ]
  },
  {
    "id": "tech-park-master-plan",
    "title": "Technology Park Master Plan",
    "titleVi": "Quy Hoạch Khu Công Nghệ",
    "category": "Urban",
    "year": "2023",
    "location": "Hai Phong, Vietnam",
    "client": "Industrial Zone Authority",
    "area": "120,000 m²",
    "grade": "Grade I",
    "thumbnail": "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
      "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=80"
    ],
    "description": "Forward-thinking urban plan for a technology and innovation district, integrating research facilities, startups, and supporting amenities in a walkable campus environment.",
    "descriptionVi": "Kế hoạch đô thị tiến bộ cho khu đổi mới công nghệ, tích hợp cơ sở nghiên cứu, startup và tiện ích hỗ trợ trong môi trường khuôn viên đi bộ được.",
    "challenge": "Create a competitive technology hub that attracts international companies while fostering innovation ecosystems and quality of life for knowledge workers.",
    "solution": "Designed compact, mixed-use clusters around central green spaces, with underground parking and dedicated cycling infrastructure. Phased development allows for market flexibility.",
    "specifications": [
      {
        "label": "Master Plan Area",
        "value": "120,000 m²"
      },
      {
        "label": "Projected Jobs",
        "value": "8,000+ positions"
      },
      {
        "label": "Building Phases",
        "value": "4 phases over 8 years"
      },
      {
        "label": "Open Space Ratio",
        "value": "40%"
      },
      {
        "label": "Planning Software",
        "value": "Revit + Urban Design Tools"
      },
      {
        "label": "Sustainability Target",
        "value": "Net Zero Carbon 2030"
      }
    ],
    "features": [
      "Innovation district zoning framework",
      "Fiber optic and 5G infrastructure",
      "District cooling and energy systems",
      "Autonomous vehicle-ready streets",
      "Innovation labs and maker spaces"
    ]
  }
];
const contact = {
  "email": "Aultropicalland@gmail.com",
  "phone": "0905717553",
  "title": "Liên Hệ",
  "address": "Trụ Sơ: Tòa nhà Trực Thăng, 3653+FV2, Nguyễn Văn Linh, phường Hòa Cường, TP Đà Nẵng\nCs1:  189 Phó Đức Chính, phường An Hải, TP Đà Nẵng\n",
  "addresses": [
    {
      "title": "Văn Phòng",
      "address": "Tòa nhà Trực thăng 4653+FV2, Nguyễn Văn Linh, Phường Hòa Cường, Tp Đà Nẵng",
      "location": "16.0583337,108.2036219"
    },
    {
      "title": "Cs 1:",
      "address": "189 Phó Đức Chính, Phường An Hải, Tp Đà Nẵng",
      "location": "16.0800513,108.2368422"
    }
  ],
  "description": "Sẵn sàng bắt đầu dự án tiếp theo? Chúng tôi rất muốn được nghe từ bạn.",
  "emergencyPhone": "0903500253"
};

function stamp(date = new Date()) {
  const pad = value => String(value).padStart(2, '0');
  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}`;
}

function convertService(old, order) {
  const text = old.description || '';
  const marker = /Hạng mục cung cấp\s*:/i.exec(text);
  const description = (marker ? text.slice(0, marker.index) : text).trim();
  const features = marker ? text.slice(marker.index + marker[0].length).split(/\r?\n/)
    .map(line => /^\s*(?:[-•+*]|\d+\.)\s+(.+)/.exec(line)?.[1]?.trim()).filter(Boolean) : [];
  const name = old.name || '';
  const urban = /Quy Hoạch/i.test(name);
  const landscape = /Cảnh Quan/i.test(name);
  return { title: name, subtitle: urban ? 'Urban Planning' : landscape ? 'Landscape Design' : 'Architecture',
    description, features, icon: urban ? 'Map' : landscape ? 'Trees' : 'Building2', display_order: order, active: true,
    created_at: old.createdAt || new Date(), updated_at: old.updatedAt || new Date() };
}

// Keep every legacy document. Empty certificates have no data, so only those may be removed.
async function archiveCollection(db, name) {
  if (!(await db.listCollections({ name }).toArray()).length) return null;
  const collection = db.collection(name);
  if (name === 'certificates' && await collection.countDocuments() === 0) {
    await collection.drop();
    return { name, action: 'dropped-empty' };
  }
  let target = `legacy_${name}_${stamp()}`;
  while ((await db.listCollections({ name: target }).toArray()).length) target += '_2';
  await collection.rename(target);
  return { name, action: 'renamed', target };
}

async function migrate() {
  await mongoose.connect(process.env.ATLAS_URI || 'mongodb://localhost:27017/company_db');
  const db = mongoose.connection.db;
  const services = db.collection('services');
  const legacy = await services.find({ name: { $exists: true } }).sort({ _id: 1 }).toArray();
  const legacyServices = db.collection('legacy_services');
  let servicesArchived = 0;
  for (const old of legacy) {
    try {
      await legacyServices.insertOne(old);
      servicesArchived += 1;
    } catch (error) {
      if (error.code !== 11000) throw error;
    }
  }
  let converted = 0;
  for (let index = 0; index < legacy.length; index++) {
    const old = legacy[index];
    const updated = await services.updateOne({ _id: old._id, name: { $exists: true } },
      { $set: convertService(old, index), $unset: { name: '', createdAt: '', updatedAt: '' } });
    converted += updated.modifiedCount;
  }
  const setting = await Setting.updateOne({ key: 'contact_content' }, { $setOnInsert: { key: 'contact_content', value: contact } }, { upsert: true });
  let imported = 0;
  for (const [index, item] of projects.entries()) {
    if (await Project.exists({ title: item.titleVi })) continue;
    const details = [
      'Thách thức / Challenge: ' + item.challenge,
      'Giải pháp / Solution: ' + item.solution,
      'Thông số kỹ thuật / Specifications:\n' + item.specifications.map(s => '- ' + s.label + ': ' + s.value).join('\n'),
      'Đặc điểm / Features:\n' + item.features.map(s => '- ' + s).join('\n'),
    ].join('\n\n');
    await Project.create({ title: item.titleVi, subtitle: item.title, category: item.category === 'Urban' ? 'Urban Planning' : item.category,
      year: item.year, location: item.location, client: item.client, area: item.area, project_size: item.grade,
      description: item.descriptionVi, details, image_url: item.thumbnail, gallery_images: item.images,
      status: 'draft', featured: false, display_order: index });
    imported++;
  }
  const archived = [];
  for (const name of ['contents', 'certificates']) {
    const result = await archiveCollection(db, name);
    if (result) archived.push(result);
  }
  console.log(JSON.stringify({ servicesArchived, servicesConverted: converted, contactSeeded: setting.upsertedCount === 1,
    projectsImported: imported, legacyCollections: archived }));
  await mongoose.disconnect();
}

migrate().catch(error => { console.error(error); mongoose.disconnect().finally(() => { process.exitCode = 1; }); });
