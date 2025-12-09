import type { Medication, HealthTip, Reminder, HealthCamp, EmergencyContact } from './definitions';

export const healthTips: HealthTip[] = [
    { id: 1, tip: "Drink at least 8 glasses of water a day to stay hydrated.", category: "General Wellness" },
    { id: 2, tip: "Aim for 30 minutes of moderate exercise most days of the week.", category: "Fitness" },
    { id: 3, tip: "Eat a balanced diet rich in fruits, vegetables, and whole grains.", category: "Nutrition" },
    { id: 4, tip: "Get 7-9 hours of quality sleep per night.", category: "Mental Health" },
    { id: 5, tip: "Wash your hands frequently to prevent the spread of germs.", category: "Hygiene" },
];

export const seasonalTips = {
  'Monsoon': 'During monsoon, prevent mosquito breeding by not letting water stagnate. Use mosquito nets and repellents to avoid dengue and malaria.',
  'Summer': 'Stay hydrated and avoid direct sun exposure between 11 AM and 4 PM to prevent heatstroke. Wear light, cotton clothing.',
  'Winter': 'Keep warm and moisturize your skin to prevent dryness. Eat foods rich in Vitamin C to boost immunity against colds and flu.',
  'Harvest': 'When working on the farm, use proper footwear and be cautious with machinery to prevent injuries. Stay hydrated and take regular breaks.'
};

export const reminders: Reminder[] = [
    { id: 1, title: 'Paracetamol', time: '09:00 AM', type: 'Medication' },
    { id: 2, title: 'Doctor Appointment', time: '04:30 PM', type: 'Appointment' },
    { id: 3, title: 'Paracetamol', time: '09:00 PM', type: 'Medication' },
];

export const healthCamps: HealthCamp[] = [
    {
        id: 1,
        name: 'General Health Checkup Camp',
        organizer: 'Municipal Corporation of Raipur & Pratham NGO',
        address: 'Community Hall, Vasant Kunj, Raipur',
        date: 'October 15, 2025',
        time: '10:00 AM - 4:00 PM',
        services: ['Blood Pressure Check', 'Blood Sugar Test', 'General Physician Consultation']
    },
    {
        id: 2,
        name: 'Child Immunization Drive',
        organizer: 'Government of Chhattisgarh',
        address: 'Primary Health Centre, Saket, Raipur',
        date: 'November 22, 2025',
        time: '09:00 AM - 2:00 PM',
        services: ['Polio Drops', 'MMR Vaccine', 'DPT Vaccine']
    },
    {
        id: 3,
        name: 'Eye Checkup Camp for Seniors',
        organizer: 'HelpAge India',
        address: 'RWA Office, Greater Kailash II, Raipur',
        date: 'January 10, 2026',
        time: '11:00 AM - 3:00 PM',
        services: ['Vision Test', 'Cataract Screening', 'Free Spectacles Distribution']
    }
];

export const emergencyContacts: EmergencyContact[] = [
    { id: 1, name: 'Police Control Room', phone: '100', type: 'Police' },
    { id: 2, name: 'Ambulance Service', phone: '108', type: 'Ambulance' },
    { id: 3, name: 'National Poison Information Centre', phone: '1800-116-117', type: 'Poison Control' },
    { id: 4, name: 'Ramkrishna Care Hospital', phone: '0771-3501701', type: 'Hospital' },
    { id: 5, name: 'AIIMS Raipur', phone: '0771-2577257', type: 'Hospital' },
    { id: 6, name: 'Mekahara Hospital', phone: '0771-2525252', type: 'Hospital' },
];
