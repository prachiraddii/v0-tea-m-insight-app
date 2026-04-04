export interface AnimalRecord {
  id: string;
  qrCode: string;
  name: string;
  species: 'Dog' | 'Cat' | 'Rabbit' | 'Bird' | 'Other';
  breed: string;
  age: string;
  color: string;
  vaccinated: boolean;
  vaccineType?: string;
  lastVaccineDate?: string;
  medicalHistory: string;
  location: string;
  behavior: string;
  weight: string;
  microchipId?: string;
  lastCheckup?: string;
  notes: string;
  dateAdded: string;
  status: 'healthy' | 'sick' | 'injured' | 'under-treatment';
}

// Sample animal database - in production, this would be in a real database
const ANIMAL_DATABASE: Record<string, AnimalRecord> = {
  'ANIMAL-001': {
    id: 'ANIMAL-001',
    qrCode: 'ANIMAL-001',
    name: 'Max',
    species: 'Dog',
    breed: 'Golden Retriever Mix',
    age: '3 years',
    color: 'Golden Brown',
    vaccinated: true,
    vaccineType: 'Rabies, DHPP',
    lastVaccineDate: '2024-01-15',
    medicalHistory: 'Mild allergies, treated with antihistamines',
    location: 'Hostel - Building A',
    behavior: 'Friendly, playful, good with kids',
    weight: '28 kg',
    microchipId: 'MCH-123456',
    lastCheckup: '2024-03-20',
    notes: 'Neutered, responds well to training',
    dateAdded: '2023-06-10',
    status: 'healthy',
  },
  'ANIMAL-002': {
    id: 'ANIMAL-002',
    qrCode: 'ANIMAL-002',
    name: 'Luna',
    species: 'Cat',
    breed: 'Domestic Shorthair',
    age: '2 years',
    color: 'Gray and White',
    vaccinated: true,
    vaccineType: 'Rabies, FVRCP',
    lastVaccineDate: '2024-02-10',
    medicalHistory: 'Previous upper respiratory infection, fully recovered',
    location: 'Hostel - Garden Area',
    behavior: 'Independent, occasionally social, prefers quiet spaces',
    weight: '4.2 kg',
    microchipId: 'MCH-789012',
    lastCheckup: '2024-03-15',
    notes: 'Spayed, needs flea prevention quarterly',
    dateAdded: '2023-08-22',
    status: 'healthy',
  },
  'ANIMAL-003': {
    id: 'ANIMAL-003',
    qrCode: 'ANIMAL-003',
    name: 'Charlie',
    species: 'Dog',
    breed: 'Labrador Mix',
    age: '1 year',
    color: 'Black',
    vaccinated: false,
    medicalHistory: 'Recently rescued, minor skin condition',
    location: 'Hostel - Medical Care Unit',
    behavior: 'Timid, warming up with staff, needs socialization',
    weight: '22 kg',
    lastCheckup: '2024-03-25',
    notes: 'Vaccination pending, schedule appointment',
    dateAdded: '2024-03-01',
    status: 'under-treatment',
  },
  'ANIMAL-004': {
    id: 'ANIMAL-004',
    qrCode: 'ANIMAL-004',
    name: 'Whiskers',
    species: 'Cat',
    breed: 'Bengal Mix',
    age: '1.5 years',
    color: 'Orange Tabby',
    vaccinated: true,
    vaccineType: 'Rabies, FVRCP',
    lastVaccineDate: '2024-01-20',
    medicalHistory: 'Injured front paw, recovering well',
    location: 'Hostel - Recovery Ward',
    behavior: 'Playful but careful with injured paw',
    weight: '3.8 kg',
    lastCheckup: '2024-03-28',
    notes: 'Pain medication twice daily, bandage change every 2 days',
    dateAdded: '2024-02-15',
    status: 'injured',
  },
  'ANIMAL-005': {
    id: 'ANIMAL-005',
    qrCode: 'ANIMAL-005',
    name: 'Buddy',
    species: 'Dog',
    breed: 'Mixed Breed',
    age: '4 years',
    color: 'Brown and White Spotted',
    vaccinated: true,
    vaccineType: 'Rabies, DHPP',
    lastVaccineDate: '2023-12-10',
    medicalHistory: 'Excellent health, no known conditions',
    location: 'Hostel - Main Campus',
    behavior: 'Loyal, protective, excellent with people',
    weight: '25 kg',
    microchipId: 'MCH-345678',
    lastCheckup: '2024-02-28',
    notes: 'Staff favorite, very well-behaved',
    dateAdded: '2022-05-18',
    status: 'healthy',
  },
};

export function getAnimalByQRCode(qrCode: string): AnimalRecord | null {
  return ANIMAL_DATABASE[qrCode] || null;
}

export function getAllAnimals(): AnimalRecord[] {
  return Object.values(ANIMAL_DATABASE);
}

export function saveAnimalRecord(animal: AnimalRecord): void {
  ANIMAL_DATABASE[animal.qrCode] = animal;
  // In production, this would save to a real database
}

export function deleteAnimalRecord(qrCode: string): void {
  delete ANIMAL_DATABASE[qrCode];
  // In production, this would delete from a real database
}

// Generate a QR code string (in production, this would use a QR library)
export function generateQRCodeString(animalId: string): string {
  return animalId;
}

// Get sample QR codes for demo purposes
export function getSampleQRCodes(): string[] {
  return Object.keys(ANIMAL_DATABASE);
}
