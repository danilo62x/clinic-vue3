import type {
  Appointment,
  Doctor,
  Evolution,
  Exam,
  Patient,
  Prescription,
  Vitals,
} from './types'

// Curated Unsplash sets por tema (IDs verificados). Médicos e pacientes usam
// fotos de pessoas reais; ambientes clínicos usam o set medical. Determinístico.
const IMG: Record<string, string[]> = {
  medical: ['1579684385127-1ef15d508118', '1631815588090-d4bfec5b1ccb', '1559757148-5c350d0d3c56', '1576091160399-112ba8d25d1d', '1519494026892-80bbd2d6fd0d', '1504813184591-01572f98c85f', '1551190822-a9333d879b1f', '1538108149393-fbbd81895907', '1530026405186-ed1f139313f8', '1612349317150-e413f6a5b16d', '1585842378054-ee2e52f94ba2', '1543333995-a78aea2eee50'],
  people:  ['1500648767791-00dcc994a43e', '1494790108377-be9c29b29330', '1507003211169-0a1dd7228f2d', '1438761681033-6461ffad8d80', '1633332755192-727a05c4013d', '1573496359142-b8d87734a5a2'],
}
function imgHash(s: string): number { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h }
function unsplash(id: string, w: number, h: number): string { return `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=70&auto=format` }
/** Deterministic avatar for doctors/patients via seed string. */
const photo = (seed: number): string => { const ids = IMG.people; return unsplash(ids[imgHash(`person-${seed}`) % ids.length], 160, 160) }

// ---- Doctors ------------------------------------------------------------

export const DOCTORS: Doctor[] = [
  { id: 1, name: 'Dra. Helena Vasconcelos', photo: photo(201), specialtyId: 'cardiology', crm: 'CRM-SP 112233', bio: 'Cardiologista com 15 anos de experiência em cardiologia clínica e preventiva.' },
  { id: 2, name: 'Dr. Rafael Monteiro', photo: photo(202), specialtyId: 'pediatrics', crm: 'CRM-SP 223344', bio: 'Pediatra dedicado ao acompanhamento do desenvolvimento infantil.' },
  { id: 3, name: 'Dra. Camila Andrade', photo: photo(203), specialtyId: 'dermatology', crm: 'CRM-RJ 334455', bio: 'Dermatologista especializada em dermatologia clínica e estética.' },
  { id: 4, name: 'Dr. Bruno Carvalho', photo: photo(204), specialtyId: 'orthopedics', crm: 'CRM-MG 445566', bio: 'Ortopedista com foco em medicina esportiva e traumatologia.' },
  { id: 5, name: 'Dra. Patrícia Lemos', photo: photo(205), specialtyId: 'gynecology', crm: 'CRM-SP 556677', bio: 'Ginecologista e obstetra com atuação em saúde da mulher.' },
  { id: 6, name: 'Dr. Eduardo Pires', photo: photo(206), specialtyId: 'neurology', crm: 'CRM-RS 667788', bio: 'Neurologista especializado em cefaleias e distúrbios do sono.' },
  { id: 7, name: 'Dra. Marina Teixeira', photo: photo(207), specialtyId: 'general', crm: 'CRM-SP 778899', bio: 'Clínica geral com abordagem integral e medicina de família.' },
  { id: 8, name: 'Dr. Felipe Nogueira', photo: photo(208), specialtyId: 'endocrinology', crm: 'CRM-PR 889900', bio: 'Endocrinologista com ênfase em diabetes e distúrbios metabólicos.' },
]

export function doctorById(id: number): Doctor | undefined {
  return DOCTORS.find((d) => d.id === id)
}

// ---- Patients -----------------------------------------------------------

export const PATIENTS: Patient[] = [
  { id: 1, name: 'Mariana Alves', photo: photo(1), birthdate: '1985-03-14', sex: 'female', phone: '+55 11 98123-4501', email: 'mariana.alves@email.com', insurance: 'Unimed', bloodType: 'A+', allergies: ['Penicilina', 'Dipirona'], chronicConditions: ['Hipertensão'], currentMedications: ['Losartana 50mg'], lastVisit: '2025-05-20', createdAt: '2022-01-10' },
  { id: 2, name: 'Carlos Eduardo Lima', photo: photo(2), birthdate: '1972-08-22', sex: 'male', phone: '+55 11 99876-2231', email: 'carlos.lima@email.com', insurance: 'Bradesco Saúde', bloodType: 'O+', allergies: [], chronicConditions: ['Diabetes tipo 2', 'Dislipidemia'], currentMedications: ['Metformina 850mg', 'Sinvastatina 20mg'], lastVisit: '2025-05-18', createdAt: '2021-11-05' },
  { id: 3, name: 'Juliana Costa', photo: photo(3), birthdate: '1990-12-02', sex: 'female', phone: '+55 21 98555-7788', email: 'juliana.costa@email.com', insurance: 'Particular', bloodType: 'B+', allergies: ['Frutos do mar'], chronicConditions: [], currentMedications: [], lastVisit: '2025-05-25', createdAt: '2023-02-03' },
  { id: 4, name: 'Felipe Moreira', photo: photo(4), birthdate: '1968-05-30', sex: 'male', phone: '+55 31 97444-1020', email: 'felipe.moreira@email.com', insurance: 'SulAmérica', bloodType: 'AB+', allergies: ['Látex'], chronicConditions: ['Asma'], currentMedications: ['Salbutamol spray'], lastVisit: '2025-04-28', createdAt: '2020-09-15' },
  { id: 5, name: 'Beatriz Santana', photo: photo(5), birthdate: '2018-07-19', sex: 'female', phone: '+55 48 98222-3344', email: 'mae.beatriz@email.com', insurance: 'Unimed', bloodType: 'O-', allergies: ['Amoxicilina'], chronicConditions: [], currentMedications: [], lastVisit: '2025-05-22', createdAt: '2019-01-20' },
  { id: 6, name: 'Gustavo Pereira', photo: photo(6), birthdate: '1995-04-08', sex: 'male', phone: '+55 41 99111-5566', email: 'gustavo.pereira@email.com', insurance: 'Amil', bloodType: 'A-', allergies: [], chronicConditions: [], currentMedications: [], lastVisit: '2025-05-15', createdAt: '2024-03-04' },
  { id: 7, name: 'Camila Rodrigues', photo: photo(7), birthdate: '1980-11-12', sex: 'female', phone: '+55 11 98777-8899', email: 'camila.rodrigues@email.com', insurance: 'Bradesco Saúde', bloodType: 'B-', allergies: ['Iodo'], chronicConditions: ['Hipotireoidismo'], currentMedications: ['Levotiroxina 75mcg'], lastVisit: '2025-05-12', createdAt: '2021-03-12' },
  { id: 8, name: 'Lucas Fernandes', photo: photo(8), birthdate: '2001-02-28', sex: 'male', phone: '+55 51 99333-1122', email: 'lucas.fernandes@email.com', insurance: 'Particular', bloodType: 'O+', allergies: [], chronicConditions: [], currentMedications: [], lastVisit: '2025-05-10', createdAt: '2023-03-20' },
  { id: 9, name: 'Patrícia Gomes', photo: photo(9), birthdate: '1958-09-03', sex: 'female', phone: '+55 81 98666-4455', email: 'patricia.gomes@email.com', insurance: 'Hapvida', bloodType: 'A+', allergies: ['AAS', 'Sulfa'], chronicConditions: ['Hipertensão', 'Artrose'], currentMedications: ['Anlodipino 5mg', 'Glicosamina'], lastVisit: '2025-05-08', createdAt: '2019-04-01' },
  { id: 10, name: 'André Carvalho', photo: photo(10), birthdate: '1976-06-17', sex: 'male', phone: '+55 61 99888-7766', email: 'andre.carvalho@email.com', insurance: 'SulAmérica', bloodType: 'AB-', allergies: [], chronicConditions: ['Refluxo gastroesofágico'], currentMedications: ['Omeprazol 20mg'], lastVisit: '2025-04-30', createdAt: '2020-04-08' },
  { id: 11, name: 'Renata Dias', photo: photo(11), birthdate: '1993-01-25', sex: 'female', phone: '+55 11 98234-5610', email: 'renata.dias@email.com', insurance: 'Unimed', bloodType: 'O+', allergies: ['Contraste iodado'], chronicConditions: ['Enxaqueca'], currentMedications: ['Propranolol 40mg'], lastVisit: '2025-05-24', createdAt: '2022-04-14' },
  { id: 12, name: 'Thiago Barbosa', photo: photo(12), birthdate: '1988-10-09', sex: 'male', phone: '+55 21 97123-9900', email: 'thiago.barbosa@email.com', insurance: 'Amil', bloodType: 'B+', allergies: [], chronicConditions: [], currentMedications: [], lastVisit: '2025-05-19', createdAt: '2023-04-19' },
  { id: 13, name: 'Fernanda Ribeiro', photo: photo(13), birthdate: '1965-03-21', sex: 'female', phone: '+55 19 98345-1188', email: 'fernanda.ribeiro@email.com', insurance: 'Bradesco Saúde', bloodType: 'A-', allergies: ['Penicilina'], chronicConditions: ['Diabetes tipo 2'], currentMedications: ['Insulina NPH', 'Metformina 1g'], lastVisit: '2025-05-06', createdAt: '2018-04-23' },
  { id: 14, name: 'Marcelo Nunes', photo: photo(14), birthdate: '1999-12-15', sex: 'male', phone: '+55 48 99456-2277', email: 'marcelo.nunes@email.com', insurance: 'Particular', bloodType: 'O+', allergies: [], chronicConditions: [], currentMedications: [], lastVisit: '2025-05-21', createdAt: '2024-04-28' },
  { id: 15, name: 'Larissa Cardoso', photo: photo(15), birthdate: '1983-07-30', sex: 'female', phone: '+55 11 98567-3366', email: 'larissa.cardoso@email.com', insurance: 'Unimed', bloodType: 'AB+', allergies: ['Nimesulida'], chronicConditions: [], currentMedications: [], lastVisit: '2025-05-23', createdAt: '2021-05-02' },
  { id: 16, name: 'Eduardo Santos', photo: photo(16), birthdate: '1955-11-04', sex: 'male', phone: '+55 51 97678-4455', email: 'eduardo.santos@email.com', insurance: 'Hapvida', bloodType: 'A+', allergies: [], chronicConditions: ['Insuficiência cardíaca', 'Hipertensão'], currentMedications: ['Carvedilol 25mg', 'Furosemida 40mg', 'Enalapril 10mg'], lastVisit: '2025-05-17', createdAt: '2017-05-07' },
  { id: 17, name: 'Sofia Martins', photo: photo(17), birthdate: '2015-09-11', sex: 'female', phone: '+55 11 98321-7788', email: 'pais.sofia@email.com', insurance: 'Amil', bloodType: 'B+', allergies: ['Ovo'], chronicConditions: ['Asma'], currentMedications: ['Budesonida inalatória'], lastVisit: '2025-05-26', createdAt: '2020-02-11' },
  { id: 18, name: 'Roberto Almeida', photo: photo(18), birthdate: '1970-04-19', sex: 'male', phone: '+55 31 99654-2010', email: 'roberto.almeida@email.com', insurance: 'SulAmérica', bloodType: 'O-', allergies: [], chronicConditions: ['Gota'], currentMedications: ['Alopurinol 300mg'], lastVisit: '2025-05-13', createdAt: '2019-08-19' },
  { id: 19, name: 'Vanessa Lopes', photo: photo(19), birthdate: '1991-08-07', sex: 'female', phone: '+55 71 98432-9988', email: 'vanessa.lopes@email.com', insurance: 'Particular', bloodType: 'A+', allergies: [], chronicConditions: [], currentMedications: [], lastVisit: '2025-05-27', createdAt: '2023-08-07' },
  { id: 20, name: 'Daniela Freitas', photo: photo(20), birthdate: '1962-02-13', sex: 'female', phone: '+55 11 98765-4321', email: 'daniela.freitas@email.com', insurance: 'Unimed', bloodType: 'B-', allergies: ['Codeína'], chronicConditions: ['Osteoporose', 'Hipertensão'], currentMedications: ['Alendronato 70mg', 'Hidroclorotiazida 25mg'], lastVisit: '2025-05-09', createdAt: '2018-12-13' },
]

export function patientById(id: number): Patient | undefined {
  return PATIENTS.find((p) => p.id === id)
}

// ---- Appointments (anchored around "today") -----------------------------

const today = new Date()
const at = (offset: number, h = 9, m = 0) => {
  const d = new Date(today)
  d.setDate(d.getDate() + offset)
  d.setHours(h, m, 0, 0)
  return d.toISOString()
}

export const APPOINTMENTS: Appointment[] = [
  // Today
  { id: 1, patientId: 1, doctorId: 1, datetime: at(0, 8, 0), type: 'in_person', status: 'completed', reason: 'Retorno — controle de pressão' },
  { id: 2, patientId: 2, doctorId: 8, datetime: at(0, 8, 30), type: 'in_person', status: 'completed', reason: 'Acompanhamento diabetes' },
  { id: 3, patientId: 11, doctorId: 6, datetime: at(0, 9, 0), type: 'telemedicine', status: 'in_progress', reason: 'Crises de enxaqueca' },
  { id: 4, patientId: 5, doctorId: 2, datetime: at(0, 9, 30), type: 'in_person', status: 'scheduled', reason: 'Consulta de rotina pediátrica' },
  { id: 5, patientId: 7, doctorId: 8, datetime: at(0, 10, 0), type: 'in_person', status: 'scheduled', reason: 'Reavaliação hipotireoidismo' },
  { id: 6, patientId: 16, doctorId: 1, datetime: at(0, 10, 30), type: 'in_person', status: 'scheduled', reason: 'Insuficiência cardíaca — controle' },
  { id: 7, patientId: 3, doctorId: 3, datetime: at(0, 11, 0), type: 'telemedicine', status: 'scheduled', reason: 'Lesão de pele' },
  { id: 8, patientId: 9, doctorId: 4, datetime: at(0, 11, 30), type: 'in_person', status: 'scheduled', reason: 'Dor articular — joelho' },
  { id: 9, patientId: 17, doctorId: 2, datetime: at(0, 14, 0), type: 'in_person', status: 'scheduled', reason: 'Crise de asma leve' },
  { id: 10, patientId: 19, doctorId: 5, datetime: at(0, 14, 30), type: 'in_person', status: 'scheduled', reason: 'Consulta ginecológica anual' },
  { id: 11, patientId: 13, doctorId: 8, datetime: at(0, 15, 0), type: 'telemedicine', status: 'scheduled', reason: 'Ajuste de insulina' },
  { id: 12, patientId: 20, doctorId: 4, datetime: at(0, 15, 30), type: 'in_person', status: 'cancelled', reason: 'Osteoporose — densitometria' },
  // Yesterday
  { id: 13, patientId: 4, doctorId: 7, datetime: at(-1, 9, 0), type: 'in_person', status: 'completed', reason: 'Quadro gripal' },
  { id: 14, patientId: 8, doctorId: 7, datetime: at(-1, 10, 0), type: 'in_person', status: 'completed', reason: 'Check-up' },
  { id: 15, patientId: 18, doctorId: 4, datetime: at(-1, 11, 0), type: 'in_person', status: 'completed', reason: 'Crise de gota' },
  { id: 16, patientId: 15, doctorId: 3, datetime: at(-1, 14, 0), type: 'telemedicine', status: 'completed', reason: 'Acne — retorno' },
  // Tomorrow
  { id: 17, patientId: 6, doctorId: 7, datetime: at(1, 9, 0), type: 'in_person', status: 'scheduled', reason: 'Dor abdominal' },
  { id: 18, patientId: 10, doctorId: 8, datetime: at(1, 9, 30), type: 'in_person', status: 'scheduled', reason: 'Refluxo — reavaliação' },
  { id: 19, patientId: 12, doctorId: 1, datetime: at(1, 10, 0), type: 'telemedicine', status: 'scheduled', reason: 'Palpitações' },
  { id: 20, patientId: 14, doctorId: 4, datetime: at(1, 10, 30), type: 'in_person', status: 'scheduled', reason: 'Dor no ombro' },
  // This week (+2..+4)
  { id: 21, patientId: 1, doctorId: 1, datetime: at(2, 8, 30), type: 'in_person', status: 'scheduled', reason: 'Retorno cardiologia' },
  { id: 22, patientId: 7, doctorId: 8, datetime: at(2, 9, 30), type: 'in_person', status: 'scheduled', reason: 'Exames de tireoide' },
  { id: 23, patientId: 9, doctorId: 4, datetime: at(2, 11, 0), type: 'in_person', status: 'scheduled', reason: 'Fisioterapia — avaliação' },
  { id: 24, patientId: 16, doctorId: 1, datetime: at(3, 8, 0), type: 'telemedicine', status: 'scheduled', reason: 'Controle de medicação' },
  { id: 25, patientId: 5, doctorId: 2, datetime: at(3, 9, 0), type: 'in_person', status: 'scheduled', reason: 'Vacinação' },
  { id: 26, patientId: 19, doctorId: 5, datetime: at(3, 10, 30), type: 'in_person', status: 'scheduled', reason: 'Resultado de exames' },
  { id: 27, patientId: 11, doctorId: 6, datetime: at(4, 9, 0), type: 'telemedicine', status: 'scheduled', reason: 'Acompanhamento enxaqueca' },
  { id: 28, patientId: 2, doctorId: 8, datetime: at(4, 10, 0), type: 'in_person', status: 'scheduled', reason: 'Hemoglobina glicada' },
  { id: 29, patientId: 13, doctorId: 8, datetime: at(4, 11, 0), type: 'in_person', status: 'scheduled', reason: 'Pé diabético — avaliação' },
  { id: 30, patientId: 20, doctorId: 4, datetime: at(4, 14, 0), type: 'in_person', status: 'scheduled', reason: 'Densitometria — retorno' },
]

// ---- Evolutions (per-patient histories) ---------------------------------

export const EVOLUTIONS: Evolution[] = [
  { id: 1, patientId: 1, doctorId: 1, date: at(-30, 8, 0), anamnesis: 'Paciente refere cefaleia occipital ocasional. Nega dor torácica ou dispneia. Aderente à medicação.', physicalExam: 'PA 148/92 mmHg, FC 78 bpm. Ausculta cardíaca normal, sem sopros. Sem edema de MMII.', hypothesis: 'Hipertensão arterial sistêmica não controlada', cid: 'I10', conduct: 'Aumentar Losartana para 50mg 12/12h. Reduzir sódio na dieta. Retorno em 30 dias com MAPA.' },
  { id: 2, patientId: 1, doctorId: 1, date: at(-2, 8, 0), anamnesis: 'Retorno. Refere melhora da cefaleia. Aferições domiciliares em torno de 130/85.', physicalExam: 'PA 132/84 mmHg, FC 72 bpm. Bom estado geral.', hypothesis: 'HAS em controle', cid: 'I10', conduct: 'Manter esquema atual. Reforçar atividade física. Retorno em 90 dias.' },
  { id: 3, patientId: 2, doctorId: 8, date: at(-45, 8, 30), anamnesis: 'Diabético tipo 2 de longa data. Refere poliúria e cansaço. Glicemias de jejum altas em casa.', physicalExam: 'IMC 31. PA 138/86. Pés sem lesões. Sensibilidade preservada.', hypothesis: 'Diabetes mellitus tipo 2 descompensado', cid: 'E11', conduct: 'Ajustar Metformina para 850mg 2x/dia. Solicitar HbA1c e perfil lipídico. Orientação nutricional.' },
  { id: 4, patientId: 2, doctorId: 8, date: at(-1, 8, 30), anamnesis: 'Retorno com exames. HbA1c 7.2%. Refere melhora dos sintomas.', physicalExam: 'PA 130/82, peso estável. Exame de pés normal.', hypothesis: 'DM2 em melhor controle metabólico', cid: 'E11', conduct: 'Manter Metformina. Acrescentar caminhada 30min/dia. Retorno em 3 meses.' },
  { id: 5, patientId: 11, doctorId: 6, date: at(-20, 9, 0), anamnesis: 'Crises de enxaqueca pulsátil, hemicraniana, 3-4x/mês, com fotofobia. Piora pré-menstrual.', physicalExam: 'Exame neurológico sem déficits focais. Fundoscopia normal.', hypothesis: 'Enxaqueca sem aura', cid: 'G43.0', conduct: 'Iniciar Propranolol 40mg/dia como profilaxia. Diário de cefaleia. Evitar gatilhos.' },
  { id: 6, patientId: 16, doctorId: 1, date: at(-15, 10, 30), anamnesis: 'IC classe funcional II. Refere dispneia aos médios esforços e ortopneia leve.', physicalExam: 'PA 118/76, FC 68. Estertores em bases. Edema +/4+ em MMII.', hypothesis: 'Insuficiência cardíaca com FE reduzida', cid: 'I50.0', conduct: 'Otimizar Furosemida. Manter Carvedilol e Enalapril. Restrição hídrica. Eco em 30 dias.' },
  { id: 7, patientId: 7, doctorId: 8, date: at(-25, 10, 0), anamnesis: 'Refere fadiga, ganho de peso e intolerância ao frio. Em uso de Levotiroxina.', physicalExam: 'Bradicardia leve. Pele seca. Sem bócio palpável.', hypothesis: 'Hipotireoidismo em ajuste', cid: 'E03.9', conduct: 'Aumentar Levotiroxina para 88mcg. Repetir TSH e T4 livre em 6 semanas.' },
  { id: 8, patientId: 9, doctorId: 4, date: at(-10, 11, 30), anamnesis: 'Dor em joelho direito, pior ao subir escadas. Rigidez matinal < 30min.', physicalExam: 'Crepitação patelar. Sem derrame articular. ADM preservada.', hypothesis: 'Gonartrose', cid: 'M17.1', conduct: 'Fisioterapia. Analgesia conforme dor. Considerar viscossuplementação. Controle de peso.' },
  { id: 9, patientId: 4, doctorId: 7, date: at(-1, 9, 0), anamnesis: 'Quadro de coriza, tosse seca e febre baixa há 3 dias. Asmático.', physicalExam: 'Tax 37.6°C. Orofaringe hiperemiada. Ausculta com sibilos esparsos.', hypothesis: 'Infecção de vias aéreas superiores em asmático', cid: 'J06.9', conduct: 'Sintomáticos. Manter Salbutamol se necessário. Retornar se piora da dispneia.' },
  { id: 10, patientId: 13, doctorId: 8, date: at(-7, 9, 0), anamnesis: 'Diabética insulinodependente. Refere hipoglicemias matinais.', physicalExam: 'Pés com pele íntegra. Pulsos presentes. PA 128/80.', hypothesis: 'DM2 insulinizada com hipoglicemia', cid: 'E11', conduct: 'Reduzir NPH noturna em 2 UI. Orientar ceia leve. Monitorar glicemia capilar.' },
  { id: 11, patientId: 18, doctorId: 4, date: at(-1, 11, 0), anamnesis: 'Dor súbita e intensa em primeiro pododáctilo, com calor e rubor local.', physicalExam: 'Hálux direito edemaciado, eritematoso, dor à palpação.', hypothesis: 'Crise aguda de gota', cid: 'M10.0', conduct: 'AINE por 7 dias. Manter Alopurinol. Hidratação. Evitar álcool e carnes vermelhas.' },
  { id: 12, patientId: 20, doctorId: 4, date: at(-12, 14, 0), anamnesis: 'Pós-menopausa, refere dores difusas. Densitometria prévia com osteopenia.', physicalExam: 'Sem deformidades. Marcha preservada.', hypothesis: 'Osteoporose', cid: 'M81.0', conduct: 'Manter Alendronato semanal. Suplementar cálcio e vitamina D. Nova densitometria em 1 ano.' },
]

// ---- Prescriptions ------------------------------------------------------

export const PRESCRIPTIONS: Prescription[] = [
  { id: 1, patientId: 1, doctorId: 1, date: at(-2, 8, 10), drugs: [{ name: 'Losartana potássica 50mg', dosage: '1 comprimido 12/12h', duration: 'Uso contínuo' }], notes: 'Aferir pressão em casa 2x ao dia.' },
  { id: 2, patientId: 2, doctorId: 8, date: at(-1, 8, 40), drugs: [{ name: 'Metformina 850mg', dosage: '1 comprimido após café e jantar', duration: 'Uso contínuo' }, { name: 'Sinvastatina 20mg', dosage: '1 comprimido à noite', duration: 'Uso contínuo' }], notes: 'Retornar com exames em 3 meses.' },
  { id: 3, patientId: 11, doctorId: 6, date: at(-20, 9, 20), drugs: [{ name: 'Propranolol 40mg', dosage: '1 comprimido pela manhã', duration: '60 dias' }], notes: 'Profilaxia de enxaqueca. Não suspender abruptamente.' },
  { id: 4, patientId: 4, doctorId: 7, date: at(-1, 9, 20), drugs: [{ name: 'Dipirona 500mg', dosage: '1 comprimido 6/6h se dor ou febre', duration: '5 dias' }, { name: 'Salbutamol spray', dosage: '2 jatos se falta de ar', duration: 'Se necessário' }], notes: 'Repouso e hidratação.' },
  { id: 5, patientId: 16, doctorId: 1, date: at(-15, 10, 50), drugs: [{ name: 'Furosemida 40mg', dosage: '1 comprimido pela manhã', duration: 'Uso contínuo' }, { name: 'Carvedilol 25mg', dosage: '1 comprimido 12/12h', duration: 'Uso contínuo' }, { name: 'Enalapril 10mg', dosage: '1 comprimido 12/12h', duration: 'Uso contínuo' }], notes: 'Pesar diariamente. Comunicar ganho > 2kg em 3 dias.' },
  { id: 6, patientId: 18, doctorId: 4, date: at(-1, 11, 30), drugs: [{ name: 'Naproxeno 500mg', dosage: '1 comprimido 12/12h', duration: '7 dias' }], notes: 'Tomar com alimento. Suspender se epigastralgia.' },
  { id: 7, patientId: 7, doctorId: 8, date: at(-25, 10, 20), drugs: [{ name: 'Levotiroxina 88mcg', dosage: '1 comprimido em jejum', duration: 'Uso contínuo' }], notes: 'Aguardar 30min antes do café.' },
]

// ---- Exams --------------------------------------------------------------

export const EXAMS: Exam[] = [
  { id: 1, patientId: 2, doctorId: 8, name: 'Hemoglobina glicada (HbA1c)', category: 'laboratory', date: at(-3, 8, 0), status: 'result', result: 'HbA1c 7,2% — controle metabólico adequado', attachment: 'hba1c_carlos.pdf' },
  { id: 2, patientId: 2, doctorId: 8, name: 'Perfil lipídico', category: 'laboratory', date: at(-3, 8, 0), status: 'result', result: 'LDL 118 / HDL 42 / TG 165 mg/dL', attachment: 'lipidico_carlos.pdf' },
  { id: 3, patientId: 1, doctorId: 1, name: 'MAPA 24h', category: 'imaging', date: at(-1, 9, 0), status: 'collected', result: '', attachment: '' },
  { id: 4, patientId: 16, doctorId: 1, name: 'Ecocardiograma transtorácico', category: 'imaging', date: at(0, 10, 0), status: 'requested', result: '', attachment: '' },
  { id: 5, patientId: 7, doctorId: 8, name: 'TSH e T4 livre', category: 'laboratory', date: at(-1, 8, 0), status: 'collected', result: '', attachment: '' },
  { id: 6, patientId: 9, doctorId: 4, name: 'Radiografia de joelho direito', category: 'imaging', date: at(-2, 11, 0), status: 'result', result: 'Redução do espaço articular medial. Osteófitos marginais.', attachment: 'rx_joelho_patricia.pdf' },
  { id: 7, patientId: 13, doctorId: 8, name: 'Glicemia de jejum', category: 'laboratory', date: at(-1, 7, 30), status: 'result', result: 'Glicemia 96 mg/dL', attachment: 'glicemia_fernanda.pdf' },
  { id: 8, patientId: 20, doctorId: 4, name: 'Densitometria óssea', category: 'imaging', date: at(0, 14, 0), status: 'requested', result: '', attachment: '' },
  { id: 9, patientId: 11, doctorId: 6, name: 'Ressonância de crânio', category: 'imaging', date: at(-5, 10, 0), status: 'result', result: 'Exame dentro dos limites da normalidade.', attachment: 'rm_cranio_renata.pdf' },
  { id: 10, patientId: 4, doctorId: 7, name: 'Hemograma completo', category: 'laboratory', date: at(0, 9, 0), status: 'requested', result: '', attachment: '' },
  { id: 11, patientId: 16, doctorId: 1, name: 'Sódio e potássio séricos', category: 'laboratory', date: at(-1, 10, 0), status: 'collected', result: '', attachment: '' },
  { id: 12, patientId: 18, doctorId: 4, name: 'Ácido úrico sérico', category: 'laboratory', date: at(-1, 11, 0), status: 'result', result: 'Ácido úrico 8,4 mg/dL — elevado', attachment: 'acido_urico_roberto.pdf' },
]

// ---- Latest vitals (per patient, mock) ----------------------------------

export const VITALS: Vitals[] = [
  { patientId: 1, bloodPressure: '132/84', heartRate: 72, temperature: 36.5, oxygen: 98, weight: 68, height: 162 },
  { patientId: 2, bloodPressure: '130/82', heartRate: 76, temperature: 36.4, oxygen: 97, weight: 92, height: 175 },
  { patientId: 11, bloodPressure: '118/76', heartRate: 68, temperature: 36.6, oxygen: 99, weight: 60, height: 168 },
  { patientId: 16, bloodPressure: '118/76', heartRate: 66, temperature: 36.3, oxygen: 96, weight: 80, height: 170 },
  { patientId: 7, bloodPressure: '122/78', heartRate: 64, temperature: 36.2, oxygen: 98, weight: 70, height: 165 },
  { patientId: 9, bloodPressure: '140/88', heartRate: 74, temperature: 36.5, oxygen: 97, weight: 74, height: 158 },
]

export function vitalsForPatient(patientId: number): Vitals {
  return (
    VITALS.find((v) => v.patientId === patientId) ?? {
      patientId,
      bloodPressure: '120/80',
      heartRate: 72,
      temperature: 36.5,
      oxygen: 98,
      weight: 70,
      height: 170,
    }
  )
}

// ---- Dashboard chart series ---------------------------------------------

/** Appointments per day across the current week. */
export const APPOINTMENTS_SERIES = {
  categories: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
  inPerson: [22, 26, 24, 28, 25, 10, 0],
  telemedicine: [8, 11, 9, 13, 12, 4, 0],
}

/** Monthly revenue (consultations + procedures), mock. */
export const REVENUE_SERIES = {
  categories: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
  data: [184000, 196000, 178000, 212000, 234000, 221000],
}
