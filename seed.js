// ============================================================
// MongoDB Seed File — Run with:
// mongosh scientific_pub seed.js
// ============================================================

db = db.getSiblingDB('scientific_pub');

// Clear existing data
db.offices.drop();
db.researchers.drop();
db.equipment.drop();
db.journals.drop();
db.papers.drop();

// ============================================================
// OFFICES
// ============================================================
db.offices.insertMany([
  { office_address: 'Building A, Room 101', phone_extension: '1001' },
  { office_address: 'Building A, Room 102', phone_extension: '1002' },
  { office_address: 'Building B, Room 201', phone_extension: '2001' },
  { office_address: 'Building B, Room 202', phone_extension: '2002' },
  { office_address: 'Building C, Room 301', phone_extension: '3001' },
  { office_address: 'Building C, Room 302', phone_extension: '3002' }
]);

// ============================================================
// RESEARCHERS
// ============================================================
db.researchers.insertMany([
  { name: 'Dr. Aisha Khan',       office_address: 'Building A, Room 101' },
  { name: 'Dr. Rajan Mehta',      office_address: 'Building A, Room 101' },
  { name: 'Dr. Priya Sharma',     office_address: 'Building A, Room 102' },
  { name: 'Dr. Carlos Rivera',    office_address: 'Building B, Room 201' },
  { name: 'Dr. Lena Fischer',     office_address: 'Building B, Room 201' },
  { name: 'Dr. Omar Farouk',      office_address: 'Building B, Room 201' },
  { name: 'Dr. Yuki Tanaka',      office_address: 'Building B, Room 202' },
  { name: 'Dr. Fatima Al-Rashid', office_address: 'Building C, Room 301' },
  { name: 'Dr. James Okonkwo',    office_address: 'Building C, Room 301' },
  { name: 'Dr. Elena Petrov',     office_address: 'Building C, Room 302' }
]);

// Get researcher IDs
const r = {};
db.researchers.find().forEach(res => { r[res.name] = res._id; });

// ============================================================
// LAB EQUIPMENT
// ============================================================
db.equipment.insertMany([
  { name: 'Electron Microscope',    calibration_standard: 'ISO 17025',      skilled_researcher_ids: [r['Dr. Aisha Khan'], r['Dr. Priya Sharma'], r['Dr. Lena Fischer'], r['Dr. Fatima Al-Rashid']] },
  { name: 'Gas Chromatograph',      calibration_standard: 'NIST-Traceable',  skilled_researcher_ids: [r['Dr. Rajan Mehta'], r['Dr. Priya Sharma'], r['Dr. Omar Farouk'], r['Dr. James Okonkwo']] },
  { name: 'Mass Spectrometer',      calibration_standard: 'ISO 17025',      skilled_researcher_ids: [r['Dr. Aisha Khan'], r['Dr. Carlos Rivera'], r['Dr. Omar Farouk'], r['Dr. Elena Petrov']] },
  { name: 'NMR Spectrometer',       calibration_standard: 'NIST-Traceable',  skilled_researcher_ids: [r['Dr. Rajan Mehta'], r['Dr. Yuki Tanaka'], r['Dr. Elena Petrov']] },
  { name: 'Flow Cytometer',         calibration_standard: 'ISO 17025',      skilled_researcher_ids: [r['Dr. Aisha Khan'], r['Dr. Lena Fischer'], r['Dr. James Okonkwo']] },
  { name: 'X-Ray Diffractometer',   calibration_standard: 'NIST-Traceable',  skilled_researcher_ids: [r['Dr. Carlos Rivera'], r['Dr. Fatima Al-Rashid']] },
  { name: 'PCR Machine',            calibration_standard: 'ISO 17025',      skilled_researcher_ids: [r['Dr. Priya Sharma'], r['Dr. Yuki Tanaka'], r['Dr. Elena Petrov']] },
  { name: 'Centrifuge',             calibration_standard: 'NIST-Traceable',  skilled_researcher_ids: [r['Dr. Lena Fischer'], r['Dr. James Okonkwo']] }
]);

// ============================================================
// JOURNAL ISSUES
// ============================================================
db.journals.insertMany([
  { title: 'Journal of Advanced Materials Research',  publication_date: new Date('2023-03-15'), format: 'Print',  editor_in_chief_id: r['Dr. Aisha Khan'] },
  { title: 'Computational Biology & Bioinformatics',  publication_date: new Date('2023-06-20'), format: 'Online', editor_in_chief_id: r['Dr. Priya Sharma'] },
  { title: 'Environmental Science Quarterly',         publication_date: new Date('2023-09-10'), format: 'Print',  editor_in_chief_id: r['Dr. Aisha Khan'] },
  { title: 'Nanotechnology & Applied Physics',        publication_date: new Date('2023-12-01'), format: 'Online', editor_in_chief_id: r['Dr. Yuki Tanaka'] },
  { title: 'Biomedical Engineering Review',           publication_date: new Date('2024-02-14'), format: 'Online', editor_in_chief_id: r['Dr. Priya Sharma'] },
  { title: 'Chemical Analysis & Spectroscopy',        publication_date: new Date('2024-05-22'), format: 'Print',  editor_in_chief_id: r['Dr. Carlos Rivera'] },
  { title: 'Genomics & Proteomics Journal',           publication_date: new Date('2024-08-30'), format: 'Online', editor_in_chief_id: r['Dr. Aisha Khan'] },
  { title: 'Materials Science Letters',               publication_date: new Date('2024-11-11'), format: 'Online', editor_in_chief_id: r['Dr. Fatima Al-Rashid'] },
  { title: 'Clinical Research Methods',               publication_date: new Date('2025-01-17'), format: 'Online', editor_in_chief_id: r['Dr. Priya Sharma'] },
  { title: 'Physics & Applied Mathematics',           publication_date: new Date('2025-04-05'), format: 'Print',  editor_in_chief_id: r['Dr. Elena Petrov'] }
]);

// Get journal IDs
const j = {};
db.journals.find().forEach(jn => { j[jn.title] = jn._id; });

// ============================================================
// RESEARCH PAPERS
// ============================================================
db.papers.insertMany([
  { title: 'Graphene Nanostructures for Energy Storage',  lead_author_id: r['Dr. Aisha Khan'],    volume_id: j['Journal of Advanced Materials Research'], author_ids: [r['Dr. Aisha Khan'], r['Dr. Rajan Mehta'], r['Dr. Lena Fischer']] },
  { title: 'Machine Learning in Protein Folding',         lead_author_id: r['Dr. Priya Sharma'],  volume_id: j['Computational Biology & Bioinformatics'],  author_ids: [r['Dr. Priya Sharma'], r['Dr. Yuki Tanaka']] },
  { title: 'Carbon Footprint Reduction via Algae',        lead_author_id: r['Dr. Carlos Rivera'], volume_id: j['Environmental Science Quarterly'],         author_ids: [r['Dr. Carlos Rivera'], r['Dr. James Okonkwo']] },
  { title: 'Quantum Dots in Solar Cell Applications',     lead_author_id: r['Dr. Lena Fischer'],  volume_id: j['Journal of Advanced Materials Research'], author_ids: [r['Dr. Lena Fischer'], r['Dr. Aisha Khan']] },
  { title: 'CRISPR Gene Editing: A Review',               lead_author_id: r['Dr. Rajan Mehta'],   volume_id: j['Computational Biology & Bioinformatics'],  author_ids: [r['Dr. Rajan Mehta'], r['Dr. Priya Sharma'], r['Dr. Omar Farouk']] },
  { title: 'Atmospheric CO2 Absorption Models',           lead_author_id: r['Dr. James Okonkwo'], volume_id: j['Environmental Science Quarterly'],         author_ids: [r['Dr. James Okonkwo'], r['Dr. Carlos Rivera']] },
  { title: 'Nano-Coatings for Anti-Corrosion Surfaces',  lead_author_id: r['Dr. Yuki Tanaka'],   volume_id: j['Nanotechnology & Applied Physics'],       author_ids: [r['Dr. Yuki Tanaka'], r['Dr. Fatima Al-Rashid']] },
  { title: 'Deep Learning for Drug Discovery',            lead_author_id: r['Dr. Priya Sharma'],  volume_id: j['Biomedical Engineering Review'],           author_ids: [r['Dr. Priya Sharma'], r['Dr. Lena Fischer'], r['Dr. Elena Petrov']] },
  { title: 'Gold Nanoparticle Synthesis',                 lead_author_id: r['Dr. Fatima Al-Rashid'], volume_id: j['Nanotechnology & Applied Physics'],   author_ids: [r['Dr. Fatima Al-Rashid'], r['Dr. Yuki Tanaka']] },
  { title: 'Metabolic Pathway Analysis in E. coli',       lead_author_id: r['Dr. Omar Farouk'],   volume_id: j['Biomedical Engineering Review'],           author_ids: [r['Dr. Omar Farouk'], r['Dr. Rajan Mehta']] },
  { title: 'Advanced Mass Spectrometry in Proteomics',    lead_author_id: r['Dr. Aisha Khan'],    volume_id: j['Chemical Analysis & Spectroscopy'],       author_ids: [r['Dr. Aisha Khan'], r['Dr. Carlos Rivera']] },
  { title: 'Whole-Genome Sequencing Techniques',          lead_author_id: r['Dr. Rajan Mehta'],   volume_id: j['Genomics & Proteomics Journal'],          author_ids: [r['Dr. Rajan Mehta'], r['Dr. James Okonkwo']] },
  { title: 'Biomarker Discovery in Cancer Research',      lead_author_id: r['Dr. Lena Fischer'],  volume_id: j['Materials Science Letters'],               author_ids: [r['Dr. Lena Fischer'], r['Dr. Fatima Al-Rashid'], r['Dr. Priya Sharma']] },
  { title: 'Numerical Methods for Fluid Dynamics',        lead_author_id: r['Dr. Elena Petrov'],  volume_id: j['Physics & Applied Mathematics'],          author_ids: [r['Dr. Elena Petrov'], r['Dr. Yuki Tanaka']] },
  { title: 'Smart Hydrogels for Drug Delivery',           lead_author_id: r['Dr. Carlos Rivera'], volume_id: j['Materials Science Letters'],               author_ids: [r['Dr. Carlos Rivera'], r['Dr. Omar Farouk']] },
  { title: 'Statistical Models in Clinical Trials',       lead_author_id: r['Dr. James Okonkwo'], volume_id: j['Clinical Research Methods'],              author_ids: [r['Dr. James Okonkwo'], r['Dr. Elena Petrov']] },
  { title: 'Novel Polymer Blends for Packaging',          lead_author_id: r['Dr. Omar Farouk'],   volume_id: j['Chemical Analysis & Spectroscopy'],       author_ids: [r['Dr. Omar Farouk'], r['Dr. Rajan Mehta']] },
  { title: 'Image-Based Diagnostics Using CNNs',          lead_author_id: r['Dr. Yuki Tanaka'],   volume_id: j['Clinical Research Methods'],              author_ids: [r['Dr. Yuki Tanaka'], r['Dr. Lena Fischer']] },
  { title: 'Quantum Computing Algorithms Review',         lead_author_id: r['Dr. Elena Petrov'],  volume_id: j['Physics & Applied Mathematics'],          author_ids: [r['Dr. Elena Petrov'], r['Dr. Aisha Khan']] },
  { title: 'Electrochemical Biosensors for Glucose',      lead_author_id: r['Dr. Fatima Al-Rashid'], volume_id: j['Chemical Analysis & Spectroscopy'],  author_ids: [r['Dr. Fatima Al-Rashid'], r['Dr. James Okonkwo'], r['Dr. Carlos Rivera']] }
]);

print('✅ Database seeded successfully!');
print('Offices: '     + db.offices.countDocuments());
print('Researchers: ' + db.researchers.countDocuments());
print('Equipment: '   + db.equipment.countDocuments());
print('Journals: '    + db.journals.countDocuments());
print('Papers: '      + db.papers.countDocuments());
