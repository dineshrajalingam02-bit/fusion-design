// Edit this file and run `npm run build`. No packages need to be installed.
import { clientProjects, clientImages, clientThirdSlide } from './client-portfolio.mjs';
export { clientThirdSlide };
export const site = {
  name: 'FDC Designz and Constructions',
  // Transparent web version prepared from the supplied gold logo.
  logo: 'assets/fusions-logo.png',
  phone: '+91 98403 35335',
  email: 'fusionsdesignz@gmail.com',
  address: '#75, Abdulkalam Road, Nagalkeni, Chromepet, Chennai - 600044',
  whatsapp: 'https://wa.me/919840335335',
  mapUrl: null,
  servicesConfirmed: true,
};

// Original FDC copy. Reference themes: personal spaces and connected delivery.
export const studio = [
  { title: 'Who we are', heading: 'Architecture and engineering. Equal partners.', first: 'FDC brings architects, interior designers, structural engineers, and planning engineers together under one roof. Design and engineering work as equal partners, connecting every space to its wider environment.', second: 'Our specialist technocrats bring more than two decades of individual experience in their respective fields, delivering integrated turnkey solutions with care, clarity, and technical expertise.', image: 'detail' },
  { title: 'Our mission', heading: 'A greener future. A better everyday life.', first: 'Enable a greener, more sustainable future through thoughtful spaces and practical solutions to environmental challenges.', second: 'Create healthier communities, both in the air and on the ground, with vision, integrity, and technical expertise guiding every decision.', image: 'living' },
  { title: 'Our vision', heading: 'Grow through knowledge. Lead with purpose.', first: 'Build industrial capabilities, support commercial growth, and develop a global enterprise by empowering our people with knowledge and leadership.', second: 'Connect the growth of our company with the development of our people and the lasting value we create for our customers.', image: 'retreat' },
];

export const team = [
  { name: 'Mukilan K', role: 'Managing Director' },
  { name: 'Thomas Verghees', role: 'Technical Director' },
  { name: 'Meghanathan', role: 'Project Manager' },
  { name: 'Ar. Kirthika Krishnamurthy', role: 'Sr. Architect' },
  { name: 'Ar. Anitha Dharanirajan', role: 'Sr. Architect' },
  { name: 'Ar. Kabila Manoharan', role: 'Designer' },
  { name: 'Er. Darshan Sabari Raj', role: 'Project Engineer', discipline: 'Civil & Structural' },
  { name: 'Er. Raghu Balakrishnan', role: 'Project Engineer', discipline: 'Civil & Interiors' },
  { name: 'Er. Viswa Chinnaswamy', role: 'Sr. Site Engineer' },
];

export const offices = [
  { title: 'Corporate Office', city: 'Chennai', address: site.address },
  { title: 'Branch Office', city: 'Hosur', address: '#35, A12, 2nd Floor, Kiran’s Arcade, Shanthi Nagar, Hosur - 635109' },
];

export const companyPrinciples = [
  { title: 'One integrated team.', description: 'Architecture, engineering, interiors, and project coordination under one roof. A single point of contact keeps designs connected, reduces rework, and supports timely delivery.' },
  { title: 'Value through design.', description: 'Evaluate ideas for energy, material, and construction savings. Consider life-cycle costs from the start, so value extends beyond the initial build.' },
  { title: 'Care through delivery.', description: 'Bring planning, supply, installation, commissioning, and quality control into one coordinated process, informed by international methods and technology.' },
];

export const processSteps = [
  { title: 'Discover', description: 'Tell us about your space, your priorities, and what needs to change.' },
  { title: 'Shape', description: 'Explore layouts, materials, and details around a shared design direction.' },
  { title: 'Coordinate', description: 'Agree the scope and next steps before moving towards execution.' },
];

// Shared sectors displayed under every service on the Services page.
export const serviceCategories = ['Residential', 'Commercial', 'Hospitality & F&B', 'Healthcare'];

export const services = [
  { id: 'architecture', title: 'Architecture', line: 'Thoughtful from the very first line.', description: 'From conceptual planning to detailed architectural development, we create environments that respond to people, place and purpose.', expertise: true, items: ['Architectural Concept & Spatial Planning', 'Building Design & Development', 'Form, Façade & Material Selection', 'Design Detailing & Coordination'], image: 'residence', alt: 'Contemporary home opening onto a tree-lined garden' },
  { id: 'interiors', title: 'Interiors', line: 'Personal in character. Practical by design.', description: 'Rooms with warmth and purpose.\nDetails that feel like you.', items: ['Space planning & room flow', 'Materials, finishes & textures', 'Furniture & lighting direction'], image: 'retreat', alt: 'Warm living room with layered natural textures' },
  { id: 'hvac', title: 'HVAC', confirmed: true, line: 'Comfort, considered in every space.', description: 'Fresh air. Balanced temperatures.\nComfort in every space.', items: ['Heating', 'Ventilation', 'Air conditioning'], image: 'detail', alt: 'Open-plan living room with pale seating and a kitchen beyond' },
  { id: 'construction', title: 'Construction', line: 'A considered path from drawing to detail.', description: 'Your vision, carefully built.\nFrom planning to final details.', items: ['Project planning', 'Design coordination', 'Execution & finish review'], image: 'kitchen', alt: 'Timber-clad residence with a broad paved courtyard and tall windows' },
];

// Archived editorial studies keep their original URLs available as clearly labelled concepts.
export const conceptArchive = [
  { slug: 'garden-house', title: 'The Garden House', category: 'Architecture', image: 'residence', alt: 'A contemporary timber and glass house around a mature tree', summary: 'An exploration of living close to nature. Open thresholds, sheltered edges, and a garden at the heart of the home.', story: 'This residential concept asks how a home can feel both open and protected. The design direction pairs a restrained material palette with generous connections to the landscape.', note: 'Timber, glass, and the changing light of a garden form the starting points for this study.', gallery: ['residence', 'living', 'detail'] },
  { slug: 'quiet-residence', title: 'A Quiet Residence', category: 'Interiors', image: 'retreat', alt: 'A light-filled living room with neutral seating and natural materials', summary: 'A study in softer living, where tactile materials and a calm palette make room for everyday rituals.', story: 'This interior direction explores the balance between shared spaces and moments of retreat. Warm surfaces, considered furniture, and subtle shifts in texture create a sense of ease.', note: 'The study focuses on the interplay of soft upholstery, natural light, and simple forms.', gallery: ['retreat', 'detail', 'living'] },
  { slug: 'light-and-line', title: 'Light & Line', category: 'Interiors', image: 'living', alt: 'A dining space with a sculptural stair and floor-to-ceiling glazing', summary: 'An open-plan interior study shaped by daylight, clear sightlines, and the meeting of timber and stone.', story: 'Light becomes a material in this concept for connected living. A simple palette allows the proportions of each space and the movement between them to take centre stage.', note: 'Clean junctions and strong horizontal lines bring coherence to the interior direction.', gallery: ['living', 'detail', 'retreat'] },
];

export const projects = clientProjects;

// Match the service order supplied in the client roadmap.
services.sort((a, b) => ['architecture', 'construction', 'interiors', 'hvac'].indexOf(a.id) - ['architecture', 'construction', 'interiors', 'hvac'].indexOf(b.id));

export const images = {
  ...clientImages,
  'banner/hero-main': { width: 1672, height: 941, alt: 'Architectural visualisation of an angular glass villa at twilight, with warm lighting and an infinity pool', source: 'Client-supplied homepage banner: Futuristic Villa at Twilight.png' },
  'banner/hero-slide-2': { width: 1672, height: 941, alt: 'Architectural visualisation of a curved white villa around a lagoon pool and circular sunken seating', source: 'Client-supplied homepage banner: Futuristic Organic Villa with Lagoon Pool.png' },
  living: { width: 1920, height: 1280, alt: 'Dining space with a stone wall, open stair, and sunlit timber floor', source: 'photo-1600607687920-4e2a09cf159d' },
  retreat: { width: 1400, height: 1050, alt: 'Sunlit living room with white armchairs, a leather sofa, and indoor plants', source: 'photo-1600210492486-724fe5c67fb0' },
  residence: { width: 1400, height: 933, alt: 'Timber and glass residence opening onto a garden', source: 'photo-1600585154340-be6161a56a0c' },
  kitchen: { width: 1400, height: 933, alt: 'Timber-clad residence with a paved courtyard and tall windows', source: 'photo-1600566753190-17f0baa2a6c3' },
  detail: { width: 1400, height: 952, alt: 'Open-plan living room with pale seating, a timber wall, and a kitchen beyond', source: 'photo-1600607687939-ce8a6c25118c' },
};
