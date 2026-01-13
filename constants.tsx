
import { Job, VisaStatus } from './types';

export const MOCK_JOBS: Job[] = [
  {
    id: '1',
    title: 'Engenheiro de Software Fullstack',
    company: 'TechGlobal Lisbon',
    location: 'Lisboa, Portugal',
    country: 'Portugal',
    salary: '€35k - €50k',
    description: 'Buscamos talentos da CPLP com experiência em React e Node.js.',
    visaSponsored: true,
    postedAt: '2 dias atrás',
    tags: ['CPLP', 'Visto Facilitado', 'Remoto']
  },
  {
    id: '2',
    title: 'Analista de Dados',
    company: 'DataSolutions SP',
    location: 'São Paulo, Brasil',
    country: 'Brasil',
    salary: 'R$ 8.000 - 12.000',
    description: 'Vaga aberta para profissionais de Angola através do acordo de mobilidade CPLP.',
    visaSponsored: true,
    postedAt: '5 horas atrás',
    tags: ['Mobilidade CPLP', 'Presencial']
  },
  {
    id: '3',
    title: 'Técnico de Manutenção Industrial',
    company: 'Industrial Canada West',
    location: 'Vancouver, Canadá',
    country: 'Canadá',
    salary: '$60k - $80k CAD',
    description: 'Experiência em petróleo e gás é um diferencial. Oferecemos suporte para Atlantic Immigration Program.',
    visaSponsored: true,
    postedAt: '1 dia atrás',
    tags: ['Atlantic Pilot', 'Imigração Qualificada']
  }
];

export const VISA_GUIDES: VisaStatus[] = [
  {
    country: 'Portugal',
    type: 'Visto CPLP / Procura de Trabalho',
    eligibility: 'High',
    requirements: [
      'Passaporte válido por 6 meses',
      'Certificado de Registro Criminal de Angola',
      'Seguro viagem ou PB4',
      'Comprovativo de meios de subsistência'
    ],
    link: 'https://vistos.mne.gov.pt/'
  },
  {
    country: 'Canadá',
    type: 'Express Entry / Atlantic Pilot',
    eligibility: 'Medium',
    requirements: [
      'Avaliação de credenciais (ECA)',
      'Teste de proficiência IELTS/TEF',
      'Experiência profissional mínima de 1 ano',
      'Prova de fundos'
    ],
    link: 'https://www.canada.ca/en/immigration-refugees-citizenship.html'
  }
];
