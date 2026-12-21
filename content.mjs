// Edit this file and run `npm run build`. No packages need to be installed.
export const site = {
  name: 'Fusions Designz and Constructions',
  // Transparent web version prepared from the supplied gold logo.
  logo: 'assets/fusions-logo.png',
  phone: null,
  email: null,
  address: null,
  whatsapp: null,
  mapUrl: null,
  servicesConfirmed: false,
};

// Original Fusions copy. Reference themes: personal spaces and connected delivery.
export const studio = [
  { title: 'Who we are', heading: 'Your space. Thoughtfully connected.', first: 'Fusions brings architecture, interiors, HVAC, and construction into one conversation, starting with the way you want your space to work and feel.', second: 'From the flow of a room to its finishing details, the aim is a place that feels distinctly yours.', image: 'detail' },
  { title: 'Our mission', heading: 'Purpose in the plan. Care in the detail.', first: 'Turn your priorities into a clear design direction, balancing everyday comfort, practical layouts, and a considered choice of materials.', second: 'Keep design and execution connected through careful planning and an agreed project scope.', image: 'living' },
  { title: 'Our vision', heading: 'A lasting place in everyday life.', first: 'Create spaces people enjoy using, where character and functionality belong together.', second: 'A fresh first impression. A better everyday experience.', image: 'retreat' },
];

export const processSteps = [
  { title: 'Discover', description: 'Tell us about your space, your priorities, and what needs to change.' },
  { title: 'Shape', description: 'Explore layouts, materials, and details around a shared design direction.' },
  { title: 'Coordinate', description: 'Agree the scope and next steps before moving towards execution.' },
];

// Shared sectors displayed under every service on the Services page.
export const serviceCategories = ['Residential', 'Commercial', 'Hospitality & F&B', 'Healthcare'];

export const services = [
  { id: 'architecture', title: 'Architecture', line: 'Thoughtful from the very first line.', description: 'Exploring the relationship between a site, its surroundings, and the people who will call it their own.', items: ['Concept & spatial planning', 'Form, light & material studies', 'Design development'], image: 'residence', alt: 'Contemporary home opening onto a tree-lined garden' },
  { id: 'interiors', title: 'Interiors', line: 'Personal in character. Practical by design.', description: 'A room should do more than look beautiful. Thoughtful layouts, layered materials, furniture, and lighting bring your style into spaces that support everyday life.', items: ['Space planning & room flow', 'Materials, finishes & textures', 'Furniture & lighting direction'], image: 'retreat', alt: 'Warm living room with layered natural textures' },
  { id: 'hvac', title: 'HVAC', confirmed: true, line: 'Comfort, considered in every space.', description: 'Heating, ventilation, and air conditioning considered alongside the layout and everyday comfort of your space. Discuss your requirements with us to agree the right scope.', items: ['Heating', 'Ventilation', 'Air conditioning'], image: 'detail', alt: 'Open-plan living room with pale seating and a kitchen beyond' },
  { id: 'construction', title: 'Construction', line: 'A considered path from drawing to detail.', description: 'A proposed approach to bringing design intent into the built environment, with attention to coordination, materials, and craft.', items: ['Project planning', 'Design coordination', 'Execution & finish review'], image: 'kitchen', alt: 'Timber-clad residence with a broad paved courtyard and tall windows' },
];

// All entries are fictional editorial concepts illustrated with stock photography.
// They do not claim authorship of the photographed spaces. Replace with approved work.
export const projects = [
  { slug: 'garden-house', title: 'The Garden House', category: 'Architecture', image: 'residence', alt: 'A contemporary timber and glass house around a mature tree', summary: 'An exploration of living close to nature. Open thresholds, sheltered edges, and a garden at the heart of the home.', story: 'This residential concept asks how a home can feel both open and protected. The design direction pairs a restrained material palette with generous connections to the landscape.', note: 'Timber, glass, and the changing light of a garden form the starting points for this study.', gallery: ['residence', 'living', 'detail'] },
  { slug: 'quiet-residence', title: 'A Quiet Residence', category: 'Interiors', image: 'retreat', alt: 'A light-filled living room with neutral seating and natural materials', summary: 'A study in softer living, where tactile materials and a calm palette make room for everyday rituals.', story: 'This interior direction explores the balance between shared spaces and moments of retreat. Warm surfaces, considered furniture, and subtle shifts in texture create a sense of ease.', note: 'The study focuses on the interplay of soft upholstery, natural light, and simple forms.', gallery: ['retreat', 'detail', 'living'] },
  { slug: 'light-and-line', title: 'Light & Line', category: 'Interiors', image: 'living', alt: 'A dining space with a sculptural stair and floor-to-ceiling glazing', summary: 'An open-plan interior study shaped by daylight, clear sightlines, and the meeting of timber and stone.', story: 'Light becomes a material in this concept for connected living. A simple palette allows the proportions of each space and the movement between them to take centre stage.', note: 'Clean junctions and strong horizontal lines bring coherence to the interior direction.', gallery: ['living', 'detail', 'retreat'] },
];

export const images = {
  living: { width: 1920, height: 1280, alt: 'Dining space with a stone wall, open stair, and sunlit timber floor', source: 'photo-1600607687920-4e2a09cf159d' },
  retreat: { width: 1400, height: 1050, alt: 'Sunlit living room with white armchairs, a leather sofa, and indoor plants', source: 'photo-1600210492486-724fe5c67fb0' },
  residence: { width: 1400, height: 933, alt: 'Timber and glass residence opening onto a garden', source: 'photo-1600585154340-be6161a56a0c' },
  kitchen: { width: 1400, height: 933, alt: 'Timber-clad residence with a paved courtyard and tall windows', source: 'photo-1600566753190-17f0baa2a6c3' },
  detail: { width: 1400, height: 952, alt: 'Open-plan living room with pale seating, a timber wall, and a kitchen beyond', source: 'photo-1600607687939-ce8a6c25118c' },
};
