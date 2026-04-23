import { MedplumClient } from '@medplum/core';
import { Patient, Observation, DiagnosticReport, Appointment, Communication, Practitioner } from '@medplum/fhirtypes';

export async function seedDemoData(medplum: MedplumClient, profile: Practitioner): Promise<void> {
  // 1. Create a Demo Patient
  const patient = await medplum.createResource<Patient>({
    resourceType: 'Patient',
    name: [{ family: 'Doe', given: ['John'], prefix: ['Mr.'] }],
    birthDate: '1985-06-12',
    gender: 'male',
    telecom: [{ system: 'phone', value: '555-0199', use: 'home' }],
    address: [{ line: ['123 Health St'], city: 'Boston', state: 'MA', postalCode: '02108' }]
  });

  // 2. Create Vital Observations
  const vitals = [
    { code: '8867-4', display: 'Heart rate', value: 72, unit: 'bpm' },
    { code: '8480-6', display: 'Systolic blood pressure', value: 120, unit: 'mmHg' },
    { code: '2708-6', display: 'Oxygen saturation', value: 98, unit: '%' },
  ];

  for (const v of vitals) {
    await medplum.createResource<Observation>({
      resourceType: 'Observation',
      status: 'final',
      subject: { reference: `Patient/${patient.id}` },
      code: { text: v.display, coding: [{ system: 'http://loinc.org', code: v.code }] },
      valueQuantity: { value: v.value, unit: v.unit, system: 'http://unitsofmeasure.org' },
      effectiveDateTime: new Date().toISOString(),
      issued: new Date().toISOString()
    });
  }

  // 3. Create a Lab Report
  await medplum.createResource<DiagnosticReport>({
    resourceType: 'DiagnosticReport',
    status: 'final',
    code: { text: 'Complete Blood Count (CBC)', coding: [{ system: 'http://loinc.org', code: '58410-2' }] },
    subject: { reference: `Patient/${patient.id}` },
    effectiveDateTime: new Date().toISOString(),
    issued: new Date().toISOString(),
    resultsInterpreter: [{ reference: `Practitioner/${profile.id}` }]
  });

  // 4. Create an Appointment
  await medplum.createResource<Appointment>({
    resourceType: 'Appointment',
    status: 'booked',
    description: 'Annual Physical',
    start: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
    end: new Date(Date.now() + 86400000 + 1800000).toISOString(),
    participant: [
      { actor: { reference: `Patient/${patient.id}`, display: 'John Doe' }, status: 'accepted' },
      { actor: { reference: `Practitioner/${profile.id}`, display: 'Current Provider' }, status: 'accepted' }
    ]
  });

  // 5. Create some initial Secure Messages
  await medplum.createResource<Communication>({
    resourceType: 'Communication',
    status: 'completed',
    sent: new Date(Date.now() - 3600000).toISOString(),
    sender: { reference: `Practitioner/${profile.id}` },
    payload: [{ contentString: 'Welcome to Nexus Health! Your initial records have been uploaded.' }]
  });
}
