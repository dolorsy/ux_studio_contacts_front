const API_BASE_URL = 'http://localhost:8080/api'

export interface ApiContact {
  id: number
  name: string
  email: string
  phone: string | null
  picture: string | null
  createdAt: string
  updatedAt: string
}

export interface CreateContactData {
  name: string
  email: string
  phone?: string
  picture?: File
}

/**
 * Fetch all contacts from the API
 */
export async function fetchContacts(): Promise<ApiContact[]> {
  const response = await fetch(`${API_BASE_URL}/contacts`)
  
  if (!response.ok) {
    throw new Error(`Failed to fetch contacts: ${response.statusText}`)
  }
  
  return response.json()
}

/**
 * Create a new contact via API
 */
export async function createContact(data: CreateContactData): Promise<ApiContact> {
  const formData = new FormData()
  formData.append('name', data.name)
  formData.append('email', data.email)
  
  if (data.phone) {
    formData.append('phone', data.phone)
  }
  
  if (data.picture) {
    formData.append('picture', data.picture)
  }
  
  const response = await fetch(`${API_BASE_URL}/contacts`, {
    method: 'POST',
    body: formData
  })
  
  if (!response.ok) {
    throw new Error(`Failed to create contact: ${response.statusText}`)
  }
  
  return response.json()
}

/**
 * Update an existing contact via API
 */
export async function updateContact(id: number, data: CreateContactData): Promise<ApiContact> {
  const formData = new FormData()
  formData.append('name', data.name)
  formData.append('email', data.email)
  
  if (data.phone) {
    formData.append('phone', data.phone)
  }
  
  if (data.picture) {
    formData.append('picture', data.picture)
  }
  
  const response = await fetch(`${API_BASE_URL}/contacts/${id}`, {
    method: 'PUT',
    body: formData
  })
  
  if (!response.ok) {
    throw new Error(`Failed to update contact: ${response.statusText}`)
  }
  
  return response.json()
}

/**
 * Delete a contact via API
 */
export async function deleteContact(id: number): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/contacts/${id}`, {
    method: 'DELETE'
  })
  
  if (!response.ok && response.status !== 204) {
    throw new Error(`Failed to delete contact: ${response.statusText}`)
  }
}
