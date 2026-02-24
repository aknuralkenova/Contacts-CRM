import axios from 'axios';
import type { Contact, ContactCreateInput, ContactUpdateInput } from '../types/contact';

const http = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 10_000,
  headers: { 'Content-Type': 'application/json' },
});

export async function getContacts(): Promise<Contact[]> {
  const { data } = await http.get<Contact[]>('/contacts');
  return data;
}

export async function getContactById(id: string): Promise<Contact> {
  const { data } = await http.get<Contact>(`/contacts/${id}`);
  return data;
}

export async function createContact(payload: ContactCreateInput): Promise<Contact> {
  const now = new Date().toISOString();

  const contactToCreate: Contact = {
    id: crypto.randomUUID(),
    ...payload,
    createdAt: now,
    updatedAt: now,
  };

  const { data } = await http.post<Contact>('/contacts', contactToCreate);
  return data;
}

export async function updateContact(payload: ContactUpdateInput): Promise<Contact> {
  const now = new Date().toISOString();
  const contactToUpdate = { ...payload, updatedAt: now };

  const { data } = await http.put<Contact>(`/contacts/${payload.id}`, contactToUpdate);
  return data;
}

export async function deleteContact(id: string): Promise<void> {
  await http.delete(`/contacts/${id}`);
}
