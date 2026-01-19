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
  // Validate required fields
  if (!data.name || !data.name.trim()) {
    throw new Error('Name is required')
  }
  
  if (!data.email || !data.email.trim()) {
    throw new Error('Email is required')
  }
  
  const formData = new FormData()
  formData.append('name', data.name.trim())
  formData.append('email', data.email.trim())
  
  if (data.phone) {
    formData.append('phone', data.phone.trim())
  }
  
  if (data.picture) {
    formData.append('picture', data.picture)
  }
  
  try {
    console.log('Creating contact with data:', {
      name: data.name,
      email: data.email,
      phone: data.phone,
      hasPicture: !!data.picture
    })
    
    const response = await fetch(`${API_BASE_URL}/contacts`, {
      method: 'POST',
      body: formData
    })
    
    console.log('API Response:', {
      status: response.status,
      statusText: response.statusText,
      ok: response.ok
    })
    
    if (!response.ok) {
      // Try to get error message from response body
      let errorMessage = `Failed to create contact: ${response.statusText}`
      try {
        const errorData = await response.json()
        console.error('API Error Data:', errorData)
        if (errorData.message) {
          errorMessage = errorData.message
        } else if (errorData.error) {
          errorMessage = errorData.error
        }
      } catch (e) {
        // If response is not JSON, try to get text
        try {
          const errorText = await response.text()
          console.error('API Error Text:', errorText)
          if (errorText) {
            errorMessage = errorText
          }
        } catch {
          // If response is not text either, use status text
        }
      }
      
      console.error('API Error Response:', {
        status: response.status,
        statusText: response.statusText,
        url: `${API_BASE_URL}/contacts`
      })
      
      throw new Error(errorMessage)
    }
    
    const result = await response.json()
    console.log('Contact created successfully:', result)
    return result
  } catch (error) {
    // Handle network errors
    if (error instanceof TypeError && error.message.includes('fetch')) {
      console.error('Network error:', error)
      throw new Error('Network error: Could not connect to the API. Make sure the backend server is running on http://localhost:8080')
    }
    console.error('Error in createContact:', error)
    throw error
  }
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
