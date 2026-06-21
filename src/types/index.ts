export type UserRole = 'reception' | 'health_professional' | 'manager' | 'admin' | 'lab_imaging';
export type PatientStatus = 'waiting' | 'triage' | 'consultation' | 'exam' | 'finished';
export type RiskClassification = 'blue' | 'green' | 'yellow' | 'orange' | 'red';
export type ExamStatus = 'requested' | 'collected' | 'analyzing' | 'reported' | 'delivered';
export type PaymentMethod = 'sus' | 'private' | 'insurance';
export type Gender = 'male' | 'female' | 'other';
export type ToothStatus = 'healthy' | 'caries' | 'restoration' | 'canal' | 'extraction' | 'implant' | 'prosthesis' | 'lesion' | 'fracture';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  specialty?: string;
  councilNumber?: string;
  phone?: string;
}

export interface Patient {
  id: string;
  name: string;
  cpf: string;
  cns?: string;
  birthDate: string;
  gender: Gender;
  phone: string;
  email?: string;
  address: Address;
  emergencyContact: EmergencyContact;
  paymentMethod: PaymentMethod;
  insurance?: Insurance;
  allergies: string[];
  chronicDiseases: string[];
  currentMedications: string[];
  bloodType?: string;
  photo?: string;
  status: PatientStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface EmergencyContact {
  name: string;
  phone: string;
  relationship: string;
}

export interface Insurance {
  name: string;
  cardNumber: string;
  validUntil: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patient: Patient;
  professionalId: string;
  professional: User;
  date: string;
  time: string;
  specialty: string;
  status: 'scheduled' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled' | 'no_show';
  type: 'consultation' | 'return' | 'exam' | 'procedure';
  notes?: string;
}

export interface Triage {
  id: string;
  patientId: string;
  patient: Patient;
  nurseId: string;
  nurse: User;
  date: string;
  bloodPressure: string;
  heartRate: number;
  temperature: number;
  oxygenSaturation: number;
  glucose?: number;
  weight: number;
  height: number;
  bmi: number;
  mainComplaint: string;
  symptoms: string[];
  riskClassification: RiskClassification;
  notes: string;
  referredTo: string;
}

export interface Consultation {
  id: string;
  patientId: string;
  patient: Patient;
  professionalId: string;
  professional: User;
  date: string;
  mainComplaint: string;
  anamnesis: string;
  clinicalHistory: string;
  physicalExam: string;
  hypotheses: string[];
  conduct: string;
  prescriptions: Prescription[];
  examRequests: ExamRequest[];
  documents: Document[];
  evolution: string;
  status: 'in_progress' | 'completed';
  specialty: string;
}

export interface Prescription {
  id: string;
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
  prescribedBy: string;
  date: string;
}

export interface ExamRequest {
  id: string;
  patientId: string;
  type: 'laboratory' | 'imaging' | 'dental';
  name: string;
  status: ExamStatus;
  requestedBy: string;
  requestedAt: string;
  performedAt?: string;
  result?: ExamResult;
  urgency: 'routine' | 'urgent' | 'emergency';
}

export interface ExamResult {
  id: string;
  examId: string;
  patientId: string;
  type: string;
  findings: string;
  report: string;
  reportedBy: string;
  reportedAt: string;
  attachments: string[];
  aiAnalysis?: AIAnalysis;
}

export interface AIAnalysis {
  summary: string;
  findings: string[];
  alerts: string[];
  suggestions: string[];
}

export interface Tooth {
  number: number;
  name: string;
  status: ToothStatus;
  observations?: string;
  procedures: DentalProcedure[];
  quadrant: 1 | 2 | 3 | 4;
}

export interface DentalProcedure {
  id: string;
  toothNumber: number;
  type: string;
  date: string;
  professional: string;
  notes: string;
  cost: number;
  status: 'planned' | 'in_progress' | 'completed';
}

export interface DentalRecord {
  id: string;
  patientId: string;
  patient: Patient;
  teeth: Tooth[];
  periodontogram?: PeriodontogramData;
  treatmentPlan: DentalProcedure[];
  photos: string[];
  radiographs: string[];
  budget?: DentalBudget;
  createdAt: string;
  updatedAt: string;
}

export interface PeriodontogramData {
  probingDepths: Record<string, number[]>;
  bleedingPoints: Record<string, boolean[]>;
  plaqueIndex: number;
  gingivalRecession: Record<string, number[]>;
}

export interface DentalBudget {
  id: string;
  procedures: { name: string; cost: number }[];
  total: number;
  discount: number;
  finalTotal: number;
  paymentPlan: string;
  validUntil: string;
  patientSignature?: string;
}

export interface Document {
  id: string;
  type: 'certificate' | 'referral' | 'declaration' | 'consent' | 'prescription' | 'report';
  title: string;
  content: string;
  createdAt: string;
  createdBy: string;
  signedBy?: string;
}

export interface Notification {
  id: string;
  type: 'alert' | 'info' | 'warning' | 'success';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  link?: string;
}

export interface DashboardStats {
  totalPatients: number;
  todayAppointments: number;
  pendingExams: number;
  scheduledConsultations: number;
  clinicalAlerts: number;
  occupancyRate: number;
}

export interface Professional extends User {
  specialties: string[];
  schedule: string[];
  availability: Record<string, string[]>;
}

export interface Specialty {
  id: string;
  name: string;
  code: string;
  description: string;
  procedures: string[];
}

export interface Unit {
  id: string;
  name: string;
  type: 'clinic' | 'hospital' | 'ubs' | 'office';
  address: Address;
  phone: string;
  email: string;
  rooms: Room[];
}

export interface Room {
  id: string;
  name: string;
  type: 'consultation' | 'procedure' | 'exam' | 'waiting';
  capacity: number;
  equipment: string[];
}

export interface FinancialRecord {
  id: string;
  patientId: string;
  type: 'budget' | 'payment' | 'expense';
  description: string;
  amount: number;
  status: 'pending' | 'paid' | 'overdue' | 'cancelled';
  dueDate?: string;
  paidAt?: string;
  paymentMethod?: string;
}
