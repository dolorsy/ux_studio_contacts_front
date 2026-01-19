import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { fetchContacts, createContact, updateContact as updateContactApi, deleteContact as deleteContactApi, type ApiContact, type CreateContactData } from '@/services/api'

export interface Contact {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  company?: string
  jobTitle?: string
  notes?: string
  profilePicture?: string
  createdAt: string
  updatedAt: string
}

export const useContactsStore = defineStore('contacts', () => {
  const contacts = ref<Contact[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const totalContacts = computed(() => contacts.value.length)

  /**
   * Convert API contact format to frontend Contact format
   */
  const mapApiContactToContact = (apiContact: ApiContact): Contact => {
    const nameParts = apiContact.name.trim().split(' ')
    const firstName = nameParts[0] || ''
    const lastName = nameParts.slice(1).join(' ') || ''
    
    // Build picture URL if picture path exists
    // Handle both relative paths and full URLs
    const profilePicture = apiContact.picture 
      ? (apiContact.picture.startsWith('http://') || apiContact.picture.startsWith('https://'))
        ? apiContact.picture
        : `http://localhost:8080/${apiContact.picture}`
      : undefined

    return {
      id: String(apiContact.id),
      firstName,
      lastName,
      email: apiContact.email,
      phone: apiContact.phone || '',
      profilePicture,
      createdAt: apiContact.createdAt,
      updatedAt: apiContact.updatedAt
    }
  }

  /**
   * Fetch all contacts from the API
   */
  const loadContacts = async () => {
    loading.value = true
    error.value = null
    try {
      const apiContacts = await fetchContacts()
      contacts.value = apiContacts.map(mapApiContactToContact)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to load contacts'
      console.error('Error loading contacts:', err)
    } finally {
      loading.value = false
    }
  }

  const getContactById = (id: string) => {
    return contacts.value.find((contact) => contact.id === id)
  }

  const addContact = async (contact: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>, pictureFile?: File) => {
    loading.value = true
    error.value = null
    try {
      const fullName = `${contact.firstName} ${contact.lastName}`.trim()
      
      const createData: CreateContactData = {
        name: fullName,
        email: contact.email,
        phone: contact.phone || undefined,
        picture: pictureFile
      }

      const apiContact = await createContact(createData)
      const newContact = mapApiContactToContact(apiContact)
      contacts.value.push(newContact)
      return newContact
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to create contact'
      console.error('Error creating contact:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const updateContact = async (id: string, contact: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>, pictureFile?: File) => {
    loading.value = true
    error.value = null
    try {
      const contactId = Number(id)
      if (isNaN(contactId)) {
        throw new Error('Invalid contact ID')
      }

      const fullName = `${contact.firstName} ${contact.lastName}`.trim()
      
      const updateData: CreateContactData = {
        name: fullName,
        email: contact.email,
        phone: contact.phone || undefined,
        picture: pictureFile
      }

      const apiContact = await updateContactApi(contactId, updateData)
      const updatedContact = mapApiContactToContact(apiContact)
      
      // Update in local state
      const index = contacts.value.findIndex((c) => c.id === id)
      if (index !== -1) {
        contacts.value[index] = updatedContact
        return updatedContact
      }
      return null
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to update contact'
      console.error('Error updating contact:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const deleteContact = async (id: string) => {
    loading.value = true
    error.value = null
    try {
      const contactId = Number(id)
      if (isNaN(contactId)) {
        throw new Error('Invalid contact ID')
      }
      
      await deleteContactApi(contactId)
      
      // Remove from local state
      const index = contacts.value.findIndex((contact) => contact.id === id)
      if (index !== -1) {
        contacts.value.splice(index, 1)
        return true
      }
      return false
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to delete contact'
      console.error('Error deleting contact:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const searchContacts = (query: string) => {
    if (!query.trim()) return contacts.value
    const lowerQuery = query.toLowerCase()
    return contacts.value.filter(
      (contact) =>
        contact.firstName.toLowerCase().includes(lowerQuery) ||
        contact.lastName.toLowerCase().includes(lowerQuery) ||
        contact.email.toLowerCase().includes(lowerQuery) ||
        contact.phone.includes(query) ||
        contact.company?.toLowerCase().includes(lowerQuery)
    )
  }

  return {
    contacts,
    totalContacts,
    loading,
    error,
    loadContacts,
    getContactById,
    addContact,
    updateContact,
    deleteContact,
    searchContacts
  }
})
