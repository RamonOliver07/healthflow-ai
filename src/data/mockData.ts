import type {
  User, Patient, Appointment, Triage, Consultation, DentalRecord,
  Document, Notification, DashboardStats, Professional, Specialty,
  Unit, FinancialRecord, Tooth, ExamRequest, ExamResult
} from '../types';

// Users / Professionals
export const mockUsers: User[] = [
  {
    id: 'user-1',
    name: 'Dra. Maria Silva',
    email: 'maria.silva@healthflow.com',
    role: 'health_professional',
    specialty: 'Clínica Geral',
    councilNumber: 'CRM 12345',
    phone: '(11) 99999-0001',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop'
  },
  {
    id: 'user-2',
    name: 'Dr. Carlos Oliveira',
    email: 'carlos.oliveira@healthflow.com',
    role: 'health_professional',
    specialty: 'Cardiologia',
    councilNumber: 'CRM 54321',
    phone: '(11) 99999-0002',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6ca5171?w=150&h=150&fit=crop'
  },
  {
    id: 'user-3',
    name: 'Dra. Ana Souza',
    email: 'ana.souza@healthflow.com',
    role: 'health_professional',
    specialty: 'Odontologia',
    councilNumber: 'CRO 98765',
    phone: '(11) 99999-0003',
    avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b9642734?w=150&h=150&fit=crop'
  },
  {
    id: 'user-4',
    name: 'Enf. João Santos',
    email: 'joao.santos@healthflow.com',
    role: 'health_professional',
    specialty: 'Enfermagem',
    councilNumber: 'COREN 11111',
    phone: '(11) 99999-0004',
    avatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb84?w=150&h=150&fit=crop'
  },
  {
    id: 'user-5',
    name: 'Dr. Pedro Costa',
    email: 'pedro.costa@healthflow.com',
    role: 'health_professional',
    specialty: 'Pediatria',
    councilNumber: 'CRM 22222',
    phone: '(11) 99999-0005',
    avatar: 'https://images.unsplash.com/photo-1537368910025-9c5c86ae1a9f?w=150&h=150&fit=crop'
  },
  {
    id: 'user-6',
    name: 'Dra. Lucia Ferreira',
    email: 'lucia.ferreira@healthflow.com',
    role: 'health_professional',
    specialty: 'Psicologia',
    councilNumber: 'CRP 33333',
    phone: '(11) 99999-0006',
    avatar: 'https://images.unsplash.com/photo-1551836022-d5d88e8b0c1e?w=150&h=150&fit=crop'
  },
  {
    id: 'user-7',
    name: 'Dr. Roberto Lima',
    email: 'roberto.lima@healthflow.com',
    role: 'health_professional',
    specialty: 'Fisioterapia',
    councilNumber: 'CREFITO 44444',
    phone: '(11) 99999-0007',
    avatar: 'https://images.unsplash.com/photo-1666214280554-f96f3c67627c?w=150&h=150&fit=crop'
  },
  {
    id: 'user-8',
    name: 'Marina Almeida',
    email: 'marina.almeida@healthflow.com',
    role: 'reception',
    phone: '(11) 99999-0008',
    avatar: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=150&h=150&fit=crop'
  },
  {
    id: 'user-9',
    name: 'Fernando Dias',
    email: 'fernando.dias@healthflow.com',
    role: 'manager',
    phone: '(11) 99999-0009',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop'
  },
  {
    id: 'user-10',
    name: 'Admin Sistema',
    email: 'admin@healthflow.com',
    role: 'admin',
    phone: '(11) 99999-0010',
  },
  {
    id: 'user-11',
    name: 'Lab Central',
    email: 'lab@healthflow.com',
    role: 'lab_imaging',
    phone: '(11) 99999-0011',
  },
];

// Patients
export const mockPatients: Patient[] = [
  {
    id: 'patient-1',
    name: 'José Ricardo Mendes',
    cpf: '123.456.789-00',
    cns: '123456789012345',
    birthDate: '1985-03-15',
    gender: 'male',
    phone: '(11) 98765-4321',
    email: 'jose.mendes@email.com',
    address: {
      street: 'Rua das Flores',
      number: '123',
      complement: 'Apto 45',
      neighborhood: 'Jardim Primavera',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01234-567'
    },
    emergencyContact: {
      name: 'Maria Mendes',
      phone: '(11) 91234-5678',
      relationship: 'Esposa'
    },
    paymentMethod: 'insurance',
    insurance: {
      name: 'Unimed',
      cardNumber: '123456789',
      validUntil: '2025-12'
    },
    allergies: ['Dipirona', 'Lactose'],
    chronicDiseases: ['Hipertensão arterial'],
    currentMedications: ['Losartana 50mg', 'Atorvastatina 20mg'],
    bloodType: 'A+',
    status: 'waiting',
    createdAt: '2024-01-15',
    updatedAt: '2024-06-20'
  },
  {
    id: 'patient-2',
    name: 'Ana Paula Costa',
    cpf: '987.654.321-00',
    cns: '987654321098765',
    birthDate: '1992-07-22',
    gender: 'female',
    phone: '(11) 97654-3210',
    email: 'ana.costa@email.com',
    address: {
      street: 'Av. Brasil',
      number: '456',
      neighborhood: 'Centro',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01000-000'
    },
    emergencyContact: {
      name: 'Carlos Costa',
      phone: '(11) 92345-6789',
      relationship: 'Pai'
    },
    paymentMethod: 'sus',
    allergies: [],
    chronicDiseases: [],
    currentMedications: [],
    bloodType: 'O-',
    status: 'triage',
    createdAt: '2024-02-10',
    updatedAt: '2024-06-20'
  },
  {
    id: 'patient-3',
    name: 'Pedro Henrique Silva',
    cpf: '456.789.123-00',
    birthDate: '2018-11-30',
    gender: 'male',
    phone: '(11) 96543-2109',
    email: 'mae.silva@email.com',
    address: {
      street: 'Rua das Palmeiras',
      number: '789',
      neighborhood: 'Vila Nova',
      city: 'Guarulhos',
      state: 'SP',
      zipCode: '07000-000'
    },
    emergencyContact: {
      name: 'Fernanda Silva',
      phone: '(11) 93456-7890',
      relationship: 'Mãe'
    },
    paymentMethod: 'private',
    allergies: ['Amendoim'],
    chronicDiseases: ['Asma'],
    currentMedications: ['Salbutamol spray'],
    bloodType: 'B+',
    status: 'consultation',
    createdAt: '2024-03-05',
    updatedAt: '2024-06-20'
  },
  {
    id: 'patient-4',
    name: 'Maria Aparecida Souza',
    cpf: '321.654.987-00',
    cns: '321654987012345',
    birthDate: '1965-05-08',
    gender: 'female',
    phone: '(11) 95432-1098',
    email: 'maria.souza@email.com',
    address: {
      street: 'Rua do Comércio',
      number: '321',
      complement: 'Casa 2',
      neighborhood: 'Centro',
      city: 'Santo André',
      state: 'SP',
      zipCode: '09000-000'
    },
    emergencyContact: {
      name: 'José Souza',
      phone: '(11) 94567-8901',
      relationship: 'Marido'
    },
    paymentMethod: 'sus',
    allergies: ['AAS'],
    chronicDiseases: ['Diabetes tipo 2', 'Hipertensão arterial'],
    currentMedications: ['Metformina 850mg', 'Enalapril 10mg', 'Glibenclamida 5mg'],
    bloodType: 'AB-',
    status: 'exam',
    createdAt: '2024-01-20',
    updatedAt: '2024-06-20'
  },
  {
    id: 'patient-5',
    name: 'Lucas Gabriel Oliveira',
    cpf: '654.321.987-00',
    birthDate: '2005-09-12',
    gender: 'male',
    phone: '(11) 94321-0987',
    email: 'lucas.oliveira@email.com',
    address: {
      street: 'Av. Industrial',
      number: '1000',
      neighborhood: 'Parque Industrial',
      city: 'Osasco',
      state: 'SP',
      zipCode: '06000-000'
    },
    emergencyContact: {
      name: 'Regina Oliveira',
      phone: '(11) 95678-9012',
      relationship: 'Mãe'
    },
    paymentMethod: 'insurance',
    insurance: {
      name: 'Bradesco Saúde',
      cardNumber: '987654321',
      validUntil: '2025-06'
    },
    allergies: [],
    chronicDiseases: [],
    currentMedications: [],
    bloodType: 'O+',
    status: 'finished',
    createdAt: '2024-04-10',
    updatedAt: '2024-06-19'
  },
  {
    id: 'patient-6',
    name: 'Francisca Lima',
    cpf: '789.123.456-00',
    cns: '789123456078912',
    birthDate: '1950-12-25',
    gender: 'female',
    phone: '(11) 93210-9876',
    address: {
      street: 'Rua da Paz',
      number: '567',
      neighborhood: 'Jardim Esperança',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '08000-000'
    },
    emergencyContact: {
      name: 'Antonio Lima',
      phone: '(11) 96789-0123',
      relationship: 'Filho'
    },
    paymentMethod: 'sus',
    allergies: ['Penicilina'],
    chronicDiseases: ['Artrite reumatoide', 'Osteoporose'],
    currentMedications: ['Metotrexato', 'Alendronato', 'Vitamina D'],
    bloodType: 'A-',
    status: 'waiting',
    createdAt: '2024-02-28',
    updatedAt: '2024-06-20'
  },
  {
    id: 'patient-7',
    name: 'Ricardo Almeida Junior',
    cpf: '159.753.852-00',
    birthDate: '1990-02-14',
    gender: 'male',
    phone: '(11) 91234-5678',
    email: 'ricardo.junior@email.com',
    address: {
      street: 'Alameda Santos',
      number: '1500',
      complement: 'Cobertura',
      neighborhood: 'Jardins',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01400-000'
    },
    emergencyContact: {
      name: 'Juliana Almeida',
      phone: '(11) 97890-1234',
      relationship: 'Irmã'
    },
    paymentMethod: 'private',
    allergies: [],
    chronicDiseases: [],
    currentMedications: [],
    bloodType: 'B+',
    status: 'waiting',
    createdAt: '2024-05-15',
    updatedAt: '2024-06-20'
  },
  {
    id: 'patient-8',
    name: 'Carla Regina Martins',
    cpf: '753.951.456-00',
    birthDate: '1988-08-20',
    gender: 'female',
    phone: '(11) 90123-4567',
    email: 'carla.martins@email.com',
    address: {
      street: 'Rua Augusta',
      number: '2000',
      complement: 'Apto 12',
      neighborhood: 'Consolação',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01300-000'
    },
    emergencyContact: {
      name: 'Regina Martins',
      phone: '(11) 98901-2345',
      relationship: 'Mãe'
    },
    paymentMethod: 'insurance',
    insurance: {
      name: 'SulAmérica',
      cardNumber: '456789123',
      validUntil: '2024-12'
    },
    allergies: ['Ibuprofeno'],
    chronicDiseases: ['Enxaqueca crônica'],
    currentMedications: ['Topiramato 50mg'],
    bloodType: 'AB+',
    status: 'triage',
    createdAt: '2024-03-22',
    updatedAt: '2024-06-20'
  },
];

// Appointments
export const mockAppointments: Appointment[] = [
  {
    id: 'apt-1',
    patientId: 'patient-1',
    patient: mockPatients[0],
    professionalId: 'user-1',
    professional: mockUsers[0],
    date: '2024-06-20',
    time: '09:00',
    specialty: 'Clínica Geral',
    status: 'in_progress',
    type: 'consultation',
    notes: 'Consulta de rotina'
  },
  {
    id: 'apt-2',
    patientId: 'patient-2',
    patient: mockPatients[1],
    professionalId: 'user-1',
    professional: mockUsers[0],
    date: '2024-06-20',
    time: '10:00',
    specialty: 'Clínica Geral',
    status: 'confirmed',
    type: 'return',
    notes: 'Retorno para avaliação de exames'
  },
  {
    id: 'apt-3',
    patientId: 'patient-3',
    patient: mockPatients[2],
    professionalId: 'user-5',
    professional: mockUsers[4],
    date: '2024-06-20',
    time: '11:00',
    specialty: 'Pediatria',
    status: 'confirmed',
    type: 'consultation',
    notes: 'Consulta pediátrica'
  },
  {
    id: 'apt-4',
    patientId: 'patient-4',
    patient: mockPatients[3],
    professionalId: 'user-2',
    professional: mockUsers[1],
    date: '2024-06-20',
    time: '14:00',
    specialty: 'Cardiologia',
    status: 'scheduled',
    type: 'consultation',
    notes: 'Primeira consulta cardiológica'
  },
  {
    id: 'apt-5',
    patientId: 'patient-5',
    patient: mockPatients[4],
    professionalId: 'user-3',
    professional: mockUsers[2],
    date: '2024-06-20',
    time: '15:30',
    specialty: 'Odontologia',
    status: 'scheduled',
    type: 'procedure',
    notes: 'Avaliação para implante dentário'
  },
  {
    id: 'apt-6',
    patientId: 'patient-6',
    patient: mockPatients[5],
    professionalId: 'user-1',
    professional: mockUsers[0],
    date: '2024-06-21',
    time: '09:00',
    specialty: 'Clínica Geral',
    status: 'scheduled',
    type: 'return'
  },
  {
    id: 'apt-7',
    patientId: 'patient-7',
    patient: mockPatients[6],
    professionalId: 'user-7',
    professional: mockUsers[6],
    date: '2024-06-21',
    time: '10:30',
    specialty: 'Fisioterapia',
    status: 'scheduled',
    type: 'consultation'
  },
  {
    id: 'apt-8',
    patientId: 'patient-8',
    patient: mockPatients[7],
    professionalId: 'user-6',
    professional: mockUsers[5],
    date: '2024-06-21',
    time: '14:00',
    specialty: 'Psicologia',
    status: 'scheduled',
    type: 'consultation'
  },
];

// Triages
export const mockTriages: Triage[] = [
  {
    id: 'triage-1',
    patientId: 'patient-1',
    patient: mockPatients[0],
    nurseId: 'user-4',
    nurse: mockUsers[3],
    date: '2024-06-20T08:30:00',
    bloodPressure: '140/90',
    heartRate: 78,
    temperature: 36.5,
    oxygenSaturation: 98,
    glucose: 110,
    weight: 85,
    height: 1.75,
    bmi: 27.76,
    mainComplaint: 'Dor de cabeça frequente há 3 dias',
    symptoms: ['Cefaleia', 'Tontura', 'Náuseas'],
    riskClassification: 'yellow',
    notes: 'Paciente relata episódios de hipertensão não controlada',
    referredTo: 'Clínica Geral'
  },
  {
    id: 'triage-2',
    patientId: 'patient-2',
    patient: mockPatients[1],
    nurseId: 'user-4',
    nurse: mockUsers[3],
    date: '2024-06-20T09:15:00',
    bloodPressure: '120/80',
    heartRate: 72,
    temperature: 36.8,
    oxygenSaturation: 99,
    weight: 62,
    height: 1.65,
    bmi: 22.77,
    mainComplaint: 'Dor abdominal',
    symptoms: ['Dor abdominal', 'Enjoo'],
    riskClassification: 'green',
    notes: 'Paciente estável',
    referredTo: 'Clínica Geral'
  },
  {
    id: 'triage-3',
    patientId: 'patient-3',
    patient: mockPatients[2],
    nurseId: 'user-4',
    nurse: mockUsers[3],
    date: '2024-06-20T10:45:00',
    bloodPressure: '100/60',
    heartRate: 92,
    temperature: 37.8,
    oxygenSaturation: 97,
    weight: 20,
    height: 1.10,
    bmi: 16.53,
    mainComplaint: 'Febre e tosse',
    symptoms: ['Febre', 'Tosse', 'Coriza'],
    riskClassification: 'yellow',
    notes: 'Criança com quadro gripal há 2 dias',
    referredTo: 'Pediatria'
  },
];

// Consultations
export const mockConsultations: Consultation[] = [
  {
    id: 'cons-1',
    patientId: 'patient-5',
    patient: mockPatients[4],
    professionalId: 'user-3',
    professional: mockUsers[2],
    date: '2024-06-19T14:00:00',
    mainComplaint: 'Dente dolorido',
    anamnesis: 'Paciente relata dor no dente molar inferior direito há aproximadamente 1 semana. Dor intensa ao mastigar e sensibilidade aumentada ao frio.',
    clinicalHistory: 'Sem histórico de doenças sistêmicas. Última consulta odontológica há 2 anos.',
    physicalExam: 'Inspeção: cárie extensa em dente 46. Percussão vertical positiva. Palpação extraoral sem alterações.',
    hypotheses: ['Cárie dentária', 'Pulpite irreversível'],
    conduct: 'Iniciar antibioticoterapia e agendar tratamento de canal.',
    prescriptions: [
      {
        id: 'presc-1',
        medication: 'Amoxicilina',
        dosage: '500mg',
        frequency: '8/8 horas',
        duration: '7 dias',
        instructions: 'Tomar junto com alimentos',
        prescribedBy: 'Dra. Ana Souza',
        date: '2024-06-19'
      },
      {
        id: 'presc-2',
        medication: 'Ibuprofeno',
        dosage: '400mg',
        frequency: '6/6 horas',
        duration: '5 dias',
        instructions: 'Tomar se houver dor',
        prescribedBy: 'Dra. Ana Souza',
        date: '2024-06-19'
      }
    ],
    examRequests: [
      {
        id: 'exam-req-1',
        patientId: 'patient-5',
        type: 'imaging',
        name: 'Radiografia periapical dente 46',
        status: 'reported',
        requestedBy: 'Dra. Ana Souza',
        requestedAt: '2024-06-19T14:30:00',
        performedAt: '2024-06-19T15:00:00',
        urgency: 'routine'
      }
    ],
    documents: [
      {
        id: 'doc-1',
        type: 'prescription',
        title: 'Receita médica',
        content: 'Amoxicilina 500mg - 8/8h por 7 dias',
        createdAt: '2024-06-19',
        createdBy: 'Dra. Ana Souza'
      }
    ],
    evolution: 'Paciente com melhora parcial após início do tratamento. Retornar em 7 dias para reavaliação e possível tratamento de canal.',
    status: 'completed',
    specialty: 'Odontologia'
  }
];

// Exam Results
export const mockExamResults: ExamResult[] = [
  {
    id: 'result-1',
    examId: 'exam-req-1',
    patientId: 'patient-5',
    type: 'Radiografia periapical',
    findings: 'Cárie extensa comprometendo cámara pulpar. Lesão periapical sugestiva de granuloma.',
    report: 'Padrão radiográfico compatível com pulpites irriversível com reação periapical. Recomenda-se tratamento endodôntico.',
    reportedBy: 'Dr. Radiologista',
    reportedAt: '2024-06-19T16:00:00',
    attachments: ['radio_46_001.jpg'],
    aiAnalysis: {
      summary: 'Radiografia periapical do dente 46 demonstra lesão cariosa extensa com comprometimento pulpar.',
      findings: [
        'Cárie extensa envolvendo toda a coroa do dente 46',
        'Sugestão de envolvimento da câmara pulpar',
        'Lesão periapical radiolúcida (granuloma periapical)'
      ],
      alerts: [
        'Urgência moderada: tratamento endodôntico necessário',
        'Risco de infecção secundária se não tratado'
      ],
      suggestions: [
        'Realizar tratamento de canal endodôntico',
        'Avaliar necessidade de cobertura com coroa protética',
        'Considerar antibioticoterapia pré-operatória'
      ]
    }
  }
];

// Dental Records
const generateTeeth = (): Tooth[] => {
  const teeth: Tooth[] = [];
  const quadrants = [1, 2, 3, 4];

  quadrants.forEach(quad => {
    for (let i = 1; i <= 8; i++) {
      const toothNumber = quad * 10 + i;
      const statuses: ('healthy' | 'caries' | 'restoration' | 'canal' | 'extraction' | 'implant' | 'prosthesis')[] =
        ['healthy', 'healthy', 'restoration', 'caries', 'healthy', 'healthy', 'canal', 'extraction'];

      teeth.push({
        number: toothNumber,
        name: getToothName(toothNumber),
        status: statuses[i - 1],
        quadrant: quad as 1 | 2 | 3 | 4,
        procedures: getToothProcedures(toothNumber)
      });
    }
  });

  return teeth;
};

const getToothName = (num: number): string => {
  const names: Record<number, string> = {
    11: 'Incisivo Central Sup. Dir.',
    12: 'Incisivo Lateral Sup. Dir.',
    13: 'Canino Sup. Dir.',
    14: '1º Pré-Molar Sup. Dir.',
    15: '2º Pré-Molar Sup. Dir.',
    16: '1º Molar Sup. Dir.',
    17: '2º Molar Sup. Dir.',
    18: '3º Molar Sup. Dir.',
    21: 'Incisivo Central Sup. Esq.',
    22: 'Incisivo Lateral Sup. Esq.',
    23: 'Canino Sup. Esq.',
    24: '1º Pré-Molar Sup. Esq.',
    25: '2º Pré-Molar Sup. Esq.',
    26: '1º Molar Sup. Esq.',
    27: '2º Molar Sup. Esq.',
    28: '3º Molar Sup. Esq.',
    31: 'Incisivo Central Inf. Esq.',
    32: 'Incisivo Lateral Inf. Esq.',
    33: 'Canino Inf. Esq.',
    34: '1º Pré-Molar Inf. Esq.',
    35: '2º Pré-Molar Inf. Esq.',
    36: '1º Molar Inf. Esq.',
    37: '2º Molar Inf. Esq.',
    38: '3º Molar Inf. Esq.',
    41: 'Incisivo Central Inf. Dir.',
    42: 'Incisivo Lateral Inf. Dir.',
    43: 'Canino Inf. Dir.',
    44: '1º Pré-Molar Inf. Dir.',
    45: '2º Pré-Molar Inf. Dir.',
    46: '1º Molar Inf. Dir.',
    47: '2º Molar Inf. Dir.',
    48: '3º Molar Inf. Dir.',
  };
  return names[num] || `Dente ${num}`;
};

const getToothProcedures = (toothNum: number): DentalProcedure[] => {
  const procedures: Record<number, DentalProcedure[]> = {
    14: [{
      id: 'proc-1',
      toothNumber: 14,
      type: 'Restauração em resina composta',
      date: '2024-05-10',
      professional: 'Dra. Ana Souza',
      notes: 'Restauração classe II realizada com sucesso',
      cost: 350,
      status: 'completed'
    }],
    27: [{
      id: 'proc-2',
      toothNumber: 27,
      type: 'Tratamento de canal',
      date: '2024-04-15',
      professional: 'Dra. Ana Souza',
      notes: 'Tratamento endodôntico concluído',
      cost: 1200,
      status: 'completed'
    }],
    38: [{
      id: 'proc-3',
      toothNumber: 38,
      type: 'Extração',
      date: '2023-11-20',
      professional: 'Dr. Carlos Oliveira',
      notes: 'Exodontia do terceiro molar inferior direito',
      cost: 450,
      status: 'completed'
    }],
    46: [{
      id: 'proc-4',
      toothNumber: 46,
      type: 'Obturação provisória',
      date: '2024-06-19',
      professional: 'Dra. Ana Souza',
      notes: 'Tratamento de canal agendado',
      cost: 0,
      status: 'in_progress'
    }]
  };
  return procedures[toothNum] || [];
};

export const mockDentalRecords: DentalRecord[] = [
  {
    id: 'dental-1',
    patientId: 'patient-5',
    patient: mockPatients[4],
    teeth: generateTeeth(),
    treatmentPlan: [
      {
        id: 'plan-1',
        toothNumber: 46,
        type: 'Tratamento de canal',
        date: '2024-06-26',
        professional: 'Dra. Ana Souza',
        notes: 'Tratamento endodôntico completo',
        cost: 1500,
        status: 'planned'
      },
      {
        id: 'plan-2',
        toothNumber: 46,
        type: 'Provisório',
        date: '2024-06-26',
        professional: 'Dra. Ana Souza',
        notes: 'Restauração provisória após canal',
        cost: 200,
        status: 'planned'
      },
      {
        id: 'plan-3',
        toothNumber: 46,
        type: 'Coroa de porcelana',
        date: '2024-07-10',
        professional: 'Dra. Ana Souza',
        notes: 'Proteção final com coroa cerâmica',
        cost: 2500,
        status: 'planned'
      },
      {
        id: 'plan-4',
        toothNumber: 25,
        type: 'Restauração estética',
        date: '2024-07-05',
        professional: 'Dra. Ana Souza',
        notes: 'Faceta em resina',
        cost: 400,
        status: 'planned'
      }
    ],
    photos: [],
    radiographs: ['radio_46_001.jpg', 'panoramica_001.jpg'],
    budget: {
      id: 'budget-1',
      procedures: [
        { name: 'Tratamento de canal dente 46', cost: 1500 },
        { name: 'Coroa de porcelana dente 46', cost: 2500 },
        { name: 'Restauração estética dente 25', cost: 400 }
      ],
      total: 4400,
      discount: 400,
      finalTotal: 4000,
      paymentPlan: '6x sem juros no cartão'
    },
    createdAt: '2024-06-19',
    updatedAt: '2024-06-19'
  }
];

// Notifications
export const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    type: 'warning',
    title: 'Alerta de Alcaparin',
    message: 'Paciente José Ricardo Mendes possui alergia a Dipirona!',
    timestamp: '2024-06-20T09:15:00',
    read: false,
    link: '/patients/patient-1'
  },
  {
    id: 'notif-2',
    type: 'info',
    title: 'Exame Laudado',
    message: 'Radiografia periapical do paciente Lucas Gabriel Oliveira disponível para análise.',
    timestamp: '2024-06-20T08:45:00',
    read: false,
    link: '/exams/result-1'
  },
  {
    id: 'notif-3',
    type: 'alert',
    title: 'Atendimento Urgente',
    message: 'Nova classificação vermelha na sala de espera',
    timestamp: '2024-06-20T07:30:00',
    read: true
  },
  {
    id: 'notif-4',
    type: 'success',
    title: 'Pagamento Confirmado',
    message: 'Pagamento de R$ 350,00 registrado para paciente Ricardo Almeida Jr.',
    timestamp: '2024-06-19T16:20:00',
    read: true
  },
  {
    id: 'notif-5',
    type: 'info',
    title: 'Novo Paciente',
    message: 'Paciente Carla Regina Martins cadastrado no sistema',
    timestamp: '2024-06-19T14:00:00',
    read: true
  }
];

// Messages
export const mockMessages = [
  {
    id: 'msg-1',
    from: 'Dra. Maria Silva',
    to: 'Recepção',
    subject: 'Paciente retorno',
    content: 'Paciente José Ricardo precisa de retorno em 15 dias para avaliação de pressão arterial.',
    timestamp: '2024-06-20T10:00:00',
    read: false
  }
];

// Dashboard Stats
export const mockDashboardStats: DashboardStats = {
  totalPatients: 1548,
  todayAppointments: 45,
  pendingExams: 12,
  scheduledConsultations: 89,
  clinicalAlerts: 3,
  occupancyRate: 78
};

// Specialties
export const mockSpecialties: Specialty[] = [
  { id: 'spec-1', name: 'Clínica Geral', code: 'CG', description: 'Atendimento clínico geral', procedures: ['Consulta', 'Retorno', 'Exame clínico'] },
  { id: 'spec-2', name: 'Cardiologia', code: 'CARD', description: 'Especialidade cardíaca', procedures: ['Eletrocardiograma', 'Ecocardiograma', 'Consulta cardiológica'] },
  { id: 'spec-3', name: 'Pediatria', code: 'PED', description: 'Atendimento infantil', procedures: ['Consulta pediátrica', 'Vacinação', 'Puericultura'] },
  { id: 'spec-4', name: 'Odontologia', code: 'ODO', description: 'Saúde bucal', procedures: ['Restauração', 'Canal', 'Extração', 'Implante', 'Prótese'] },
  { id: 'spec-5', name: 'Ginecologia', code: 'GIN', description: 'Saúde da mulher', procedures: ['Preventivo', 'Pré-natal', 'Consulta ginecológica'] },
  { id: 'spec-6', name: 'Psicologia', code: 'PSI', description: 'Saúde mental', procedures: ['Terapia individual', 'Terapia em grupo', 'Avaliação psicológica'] },
  { id: 'spec-7', name: 'Fisioterapia', code: 'FISIO', description: 'Reabilitação física', procedures: ['Sessão de fisioterapia', 'Avaliação funcional'] },
  { id: 'spec-8', name: 'Dermatologia', code: 'DERM', description: 'Saúde da pele', procedures: ['Consulta dermatológica', 'Biopsia', 'Cromo'] },
  { id: 'spec-9', name: 'Ortopedia', code: 'ORTO', description: 'Saúde óssea e articular', procedures: ['Consulta ortopédica', 'Imobilização', 'RPG'] },
  { id: 'spec-10', name: 'Nutrição', code: 'NUT', description: 'Orientação nutricional', procedures: ['Consulta nutricional', 'Plano alimentar'] },
  { id: 'spec-11', name: 'Endocrinologia', code: 'ENDO', description: 'Distúrbios hormonais', procedures: ['Consulta endocrinológica'] },
  { id: 'spec-12', name: 'Neurologia', code: 'NEURO', description: 'Distúrbios neurológicos', procedures: ['Consulta neurológica', 'EEG'] }
];

// Units
export const mockUnits: Unit[] = [
  {
    id: 'unit-1',
    name: 'Unidade Central - São Paulo',
    type: 'clinic',
    address: {
      street: 'Av. Paulista',
      number: '1000',
      neighborhood: 'Bela Vista',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01310-100'
    },
    phone: '(11) 3000-0000',
    email: 'central@healthflow.com',
    rooms: [
      { id: 'room-1', name: 'Consultório 1', type: 'consultation', capacity: 1, equipment: ['Macas', 'Negatoscópio'] },
      { id: 'room-2', name: 'Consultório 2', type: 'consultation', capacity: 1, equipment: ['Macas', 'Negatoscópio'] },
      { id: 'room-3', name: 'Consultório 3', type: 'consultation', capacity: 1, equipment: ['Cadeira odontológica'] },
      { id: 'room-4', name: 'Sala de Procedimentos', type: 'procedure', capacity: 4, equipment: ['Foco cirúrgico', 'Aparelho de anestesia'] },
      { id: 'room-5', name: 'Sala de Exames', type: 'exam', capacity: 1, equipment: ['Ultrassom', 'Eletrocardiógrafo'] }
    ]
  },
  {
    id: 'unit-2',
    name: 'UBS Vila Nova',
    type: 'ubs',
    address: {
      street: 'Rua da Saúde',
      number: '500',
      neighborhood: 'Vila Nova',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '02000-000'
    },
    phone: '(11) 3000-1111',
    email: 'ubs.vilanova@healthflow.com',
    rooms: [
      { id: 'room-6', name: 'Consultório 1', type: 'consultation', capacity: 1, equipment: [] },
      { id: 'room-7', name: 'Sala de Triagem', type: 'consultation', capacity: 3, equipment: [] },
      { id: 'room-8', name: 'Sala de Vacinas', type: 'procedure', capacity: 5, equipment: [] }
    ]
  }
];

// Financial Records
export const mockFinancialRecords: FinancialRecord[] = [
  {
    id: 'fin-1',
    patientId: 'patient-5',
    type: 'payment',
    description: 'Consulta odontológica + restauração',
    amount: 700,
    status: 'paid',
    paidAt: '2024-06-19T16:00:00',
    paymentMethod: 'credit_card'
  },
  {
    id: 'fin-2',
    patientId: 'patient-7',
    type: 'budget',
    description: 'Orçamento: Tratamento de canal + coroa',
    amount: 4000,
    status: 'pending',
    dueDate: '2024-07-20'
  },
  {
    id: 'fin-3',
    patientId: 'patient-1',
    type: 'payment',
    description: 'Consulta clínica geral',
    amount: 250,
    status: 'paid',
    paidAt: '2024-06-18T10:00:00',
    paymentMethod: 'insurance'
  }
];

// Monthly statistics for charts
export const monthlyStats = [
  { month: 'Jan', consultations: 320, procedures: 145, exams: 89 },
  { month: 'Fev', consultations: 280, procedures: 130, exams: 76 },
  { month: 'Mar', consultations: 350, procedures: 160, exams: 95 },
  { month: 'Abr', consultations: 420, procedures: 175, exams: 110 },
  { month: 'Mai', consultations: 380, procedures: 165, exams: 98 },
  { month: 'Jun', consultations: 400, procedures: 180, exams: 105 },
];

// AI Assistant prompts
export const aiPrompts = {
  summarizeHistory: 'Resumir histórico do paciente',
  identifyAlerts: 'Identificar pontos de atenção no prontuário',
  suggestAnamnesis: 'Sugerir perguntas para anamnese',
  organizeSymptoms: 'Organizar sintomas relatados',
  compareExams: 'Comparar exames anteriores',
  generateReport: 'Gerar resumo de exame',
  findingsReview: 'Sugerir possíveis achados',
  writeEvolution: 'Ajudar na escrita de evolução',
  treatmentPlan: 'Criar plano de tratamento odontológico',
  checkMissingInfo: 'Verificar informações faltantes',
  allergiesAlert: 'Alertar sobre alergias e medicamentos'
};

// AI Generated Analysis
export const aiAnalysisMessages = {
  historySummary: `
**Resumo Clínico do Paciente**

Paciente masculino de 39 anos, histórico relevante de hipertensão arterial em tratamento.
Possui alergias registradas a Dipirona e Lactose.
Medicamentos atuais: Losartana 50mg e Atorvastatina 20mg.

*Ponto de Atenção: Alertar profissional sobre alergia à Dipirona antes de prescrever analgésicos.*
`,
  missingInfo: `
**Informações Faltantes no Cadastro**

- Campo CNS (Cartão Nacional de Saúde) vazio
- Foto de perfil não cadastrada
- Última atualização do cadastro há 6 meses

*Recomendado: solicitar ao paciente durante a recepção*
`,
  symptomAnalysis: `
**Organização de Sintomas**

Sintomas relatados:
1. Cefaleia - intensidade 7/10, início há 3 dias
2. Tontura - associada a mudanças de posição
3. Náuseas - principalmente pela manhã

*Possível correlação com descontrole pressórico. Recomenda-se verificação da PA atual.*
`
};

// Help pages
export const helpPages = {
  lgpdDisclaimer: 'Este sistema está em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018). Todos os dados pessoais são coletados e tratados com finalidade específica para prestação de serviços de saúde.',
  medicalDisclaimer: 'As informações da IA são apenas apoio à decisão clínica. A avaliação final deve ser realizada por profissional habilitado.'
};
