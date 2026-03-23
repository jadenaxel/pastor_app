export type Preacher = {
  id: string;
  name: string;
  publicName: string;
  role: string;
  association: string;
  zone: string;
  district: string;
  church: string;
  city: string;
  years: number;
  bio: string;
  specialties: string[];
  availability: string;
};

export type Activity = {
  id: string;
  date: string;
  title: string;
  type: string;
  association: string;
  place: string;
  speakerId: string;
  description: string;
  time: string;
};

export type ProfileData = {
  firstName: string;
  lastName: string;
  publicName: string;
  role: string;
  email: string;
  phone: string;
  association: string;
  district: string;
  joinedAt: string;
  bio: string;
};

export const heroImage =
  'https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1600&q=80';

export const preachers: Preacher[] = [
  {
    id: 'samuel-rivera',
    name: 'Samuel Rivera',
    publicName: 'srivera',
    role: 'Predicador laico',
    association: 'Asociacion Central',
    zone: 'Zona Norte',
    district: 'Distrito Esperanza',
    church: 'Iglesia Betel',
    city: 'Santo Domingo',
    years: 12,
    bio: 'Acompana semanas de oracion, evangelismo publico y retiros de liderazgo para iglesias urbanas.',
    specialties: ['Evangelismo', 'Jovenes', 'Familias'],
    availability: 'Disponible en abril',
  },
  {
    id: 'maria-gomez',
    name: 'Maria Gomez',
    publicName: 'mgomez',
    role: 'Conferencista',
    association: 'Asociacion Sur',
    zone: 'Zona Este',
    district: 'Distrito Faro',
    church: 'Iglesia Maranatha',
    city: 'La Romana',
    years: 9,
    bio: 'Trabaja con ministerios femeniles, discipulado personal y programas especiales de fin de semana.',
    specialties: ['Mujer', 'Discipulado', 'Mayordomia'],
    availability: 'Agenda abierta en mayo',
  },
  {
    id: 'daniel-perez',
    name: 'Daniel Perez',
    publicName: 'dperez',
    role: 'Evangelista',
    association: 'Asociacion Central',
    zone: 'Zona Metropolitana',
    district: 'Distrito Gracia',
    church: 'Iglesia Sinai',
    city: 'Santiago',
    years: 15,
    bio: 'Conduce campanas de esperanza, capacitaciones de pequenos grupos y jornadas misioneras.',
    specialties: ['Campanas', 'Liderazgo', 'Mision'],
    availability: 'Reservas para junio',
  },
  {
    id: 'rebeca-santos',
    name: 'Rebeca Santos',
    publicName: 'rsantos',
    role: 'Predicadora invitada',
    association: 'Asociacion Norte',
    zone: 'Zona Cibao',
    district: 'Distrito Roca',
    church: 'Iglesia Emanuel',
    city: 'Moca',
    years: 7,
    bio: 'Se enfoca en ninos, adolescentes y proyectos comunitarios con enfoque biblico y practico.',
    specialties: ['Ninos', 'Adolescentes', 'Comunidad'],
    availability: 'Libre en fines de semana',
  },
  {
    id: 'jonatan-medina',
    name: 'Jonatan Medina',
    publicName: 'jmedina',
    role: 'Predicador distrital',
    association: 'Asociacion Este',
    zone: 'Zona Costera',
    district: 'Distrito Manantial',
    church: 'Iglesia Nueva Vida',
    city: 'Higuey',
    years: 11,
    bio: 'Acompana congresos de caballeros, escuelas sabaticas especiales y semanas de consagracion.',
    specialties: ['Caballeros', 'Escuela Sabatica', 'Consagracion'],
    availability: 'Disponible en abril y mayo',
  },
  {
    id: 'elisa-cruz',
    name: 'Elisa Cruz',
    publicName: 'ecruz',
    role: 'Oradora biblica',
    association: 'Asociacion Sur',
    zone: 'Zona Fronteriza',
    district: 'Distrito Restauracion',
    church: 'Iglesia El Redentor',
    city: 'San Juan',
    years: 10,
    bio: 'Sirve en congresos de damas, retiros espirituales y series doctrinales para miembros nuevos.',
    specialties: ['Doctrina', 'Damas', 'Retiros'],
    availability: 'Agenda flexible',
  },
];

export const activities: Activity[] = [
  {
    id: 'culto-jovenes',
    date: '2026-03-07',
    title: 'Culto especial de jovenes',
    type: 'Culto juvenil',
    association: 'Asociacion Central',
    place: 'Iglesia Betel',
    speakerId: 'samuel-rivera',
    description: 'Encuentro de alabanza, testimonio y mensaje enfocado en servicio y mision juvenil.',
    time: '7:30 PM',
  },
  {
    id: 'seminario-discipulado',
    date: '2026-03-15',
    title: 'Seminario de discipulado',
    type: 'Capacitacion',
    association: 'Asociacion Sur',
    place: 'Iglesia Maranatha',
    speakerId: 'maria-gomez',
    description: 'Taller practico para lideres locales que quieren fortalecer el acompanamiento espiritual.',
    time: '4:00 PM',
  },
  {
    id: 'jornada-esperanza',
    date: '2026-03-22',
    title: 'Jornada de esperanza',
    type: 'Evangelismo',
    association: 'Asociacion Central',
    place: 'Iglesia Sinai',
    speakerId: 'daniel-perez',
    description: 'Programa especial con mensaje central, visita comunitaria y llamado espiritual.',
    time: '10:00 AM',
  },
  {
    id: 'retiro-familias',
    date: '2026-03-26',
    title: 'Retiro para familias',
    type: 'Retiro',
    association: 'Asociacion Norte',
    place: 'Campamento Cibao',
    speakerId: 'rebeca-santos',
    description: 'Fin de semana de renovacion para matrimonios y padres con talleres y plenarias.',
    time: '9:00 AM',
  },
  {
    id: 'escuela-sabatica',
    date: '2026-04-04',
    title: 'Escuela sabatica especial',
    type: 'Escuela sabatica',
    association: 'Asociacion Este',
    place: 'Iglesia Nueva Vida',
    speakerId: 'jonatan-medina',
    description: 'Direccion especial con clase magistral, dinamicas y sermoncillo de cierre.',
    time: '9:15 AM',
  },
  {
    id: 'congreso-damas',
    date: '2026-04-12',
    title: 'Congreso de damas',
    type: 'Congreso',
    association: 'Asociacion Sur',
    place: 'Iglesia El Redentor',
    speakerId: 'elisa-cruz',
    description: 'Dia de inspiracion y formacion con temas de fe, servicio y liderazgo piadoso.',
    time: '5:00 PM',
  },
];

export const howItWorks = [
  {
    number: '1',
    icon: 'search',
    title: 'Explora predicadores',
    description:
      'Utiliza nuestros filtros para encontrar predicadores por asociacion, zona, distrito o iglesia.',
  },
  {
    number: '2',
    icon: 'mail',
    title: 'Solicita reserva',
    description:
      'Envia una solicitud directa para validar disponibilidad, tipo de actividad y necesidades del evento.',
  },
  {
    number: '3',
    icon: 'calendar',
    title: 'Confirmacion',
    description:
      'Coordina fechas, detalles finales y seguimiento desde una experiencia simple y ordenada.',
  },
];

export const profileData: ProfileData = {
  firstName: 'Jondy',
  lastName: 'Diaz',
  publicName: 'ydiaz',
  role: 'Administrador',
  email: 'jondydiaz@hotmail.com',
  phone: '(809) 555-0198',
  association: 'Asociacion Central',
  district: 'Distrito Esperanza',
  joinedAt: '24 Dec 2025',
  bio: 'Superviso la coordinacion de predicadores, la validacion de solicitudes y la publicacion de actividades regionales.',
};
