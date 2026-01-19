<template>
  <div class="home-view">
    <button class="back-button">
      <img src="@/assets/icons/Back arrow.png" alt="Back" />
    </button>
    <button class="light-mode-button">
      <img src="@/assets/icons/Light mode.png" alt="Light mode" />
    </button>
    <div class="contacts-headline-wrapper">
      <div class="horizontal-line horizontal-line-top"></div>
      <div class="contacts-headline">
        <h1 class="title">Contacts</h1>
        <div class="buttons">
        <div class="secondary-buttons">
          <button class="icon-btn" title="Settings">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M19.4 15C19.2669 15.3016 19.2272 15.6362 19.286 15.9606C19.3448 16.285 19.4995 16.5843 19.73 16.82L19.79 16.88C19.976 17.0657 20.1235 17.2863 20.2241 17.5291C20.3248 17.7719 20.3766 18.0322 20.3766 18.295C20.3766 18.5578 20.3248 18.8181 20.2241 19.0609C20.1235 19.3037 19.976 19.5243 19.79 19.71C19.6043 19.896 19.3837 20.0435 19.1409 20.1441C18.8981 20.2448 18.6378 20.2966 18.375 20.2966C18.1122 20.2966 17.8519 20.2448 17.6091 20.1441C17.3663 20.0435 17.1457 19.896 16.96 19.71L16.9 19.65C16.6643 19.4195 16.365 19.2648 16.0406 19.206C15.7162 19.1472 15.3816 19.1869 15.08 19.32C14.7842 19.4468 14.532 19.6572 14.3543 19.9255C14.1766 20.1938 14.0813 20.5082 14.08 20.83V21C14.08 21.5304 13.8693 22.0391 13.4942 22.4142C13.1191 22.7893 12.6104 23 12.08 23C11.5496 23 11.0409 22.7893 10.6658 22.4142C10.2907 22.0391 10.08 21.5304 10.08 21V20.91C10.0723 20.579 9.96512 20.258 9.77251 19.9887C9.5799 19.7194 9.31074 19.5143 9 19.4C8.69838 19.2669 8.36381 19.2272 8.03941 19.286C7.71502 19.3448 7.41568 19.4995 7.18 19.73L7.12 19.79C6.93425 19.976 6.71368 20.1235 6.47088 20.2241C6.22808 20.3248 5.96783 20.3766 5.705 20.3766C5.44217 20.3766 5.18192 20.3248 4.93912 20.2241C4.69632 20.1235 4.47575 19.976 4.29 19.79C4.10405 19.6043 3.95653 19.3837 3.85588 19.1409C3.75523 18.8981 3.70343 18.6378 3.70343 18.375C3.70343 18.1122 3.75523 17.8519 3.85588 17.6091C3.95653 17.3663 4.10405 17.1457 4.29 16.96L4.35 16.9C4.58054 16.6643 4.73519 16.365 4.794 16.0406C4.85282 15.7162 4.81312 15.3816 4.68 15.08C4.55324 14.7842 4.34276 14.532 4.07447 14.3543C3.80618 14.1766 3.49179 14.0813 3.17 14.08H3C2.46957 14.08 1.96086 13.8693 1.58579 13.4942C1.21071 13.1191 1 12.6104 1 12.08C1 11.5496 1.21071 11.0409 1.58579 10.6658C1.96086 10.2907 2.46957 10.08 3 10.08H3.09C3.42099 10.0723 3.742 9.96512 4.0113 9.77251C4.28059 9.5799 4.48572 9.31074 4.6 9C4.73312 8.69838 4.77282 8.36381 4.714 8.03941C4.65519 7.71502 4.50054 7.41568 4.27 7.18L4.21 7.12C4.02405 6.93425 3.87653 6.71368 3.77588 6.47088C3.67523 6.22808 3.62343 5.96783 3.62343 5.705C3.62343 5.44217 3.67523 5.18192 3.77588 4.93912C3.87653 4.69632 4.02405 4.47575 4.21 4.29C4.39575 4.10405 4.61632 3.95653 4.85912 3.85588C5.10192 3.75523 5.36217 3.70343 5.625 3.70343C5.88783 3.70343 6.14808 3.75523 6.39088 3.85588C6.63368 3.95653 6.85425 4.10405 7.04 4.29L7.1 4.35C7.33568 4.58054 7.63502 4.73519 7.95941 4.794C8.28381 4.85282 8.61838 4.81312 8.92 4.68H9C9.29577 4.55324 9.54802 4.34276 9.72569 4.07447C9.90337 3.80618 9.99872 3.49179 10 3.17V3C10 2.46957 10.2107 1.96086 10.5858 1.58579C10.9609 1.21071 11.4696 1 12 1C12.5304 1 13.0391 1.21071 13.4142 1.58579C13.7893 1.96086 14 2.46957 14 3V3.09C14.0013 3.41179 14.0966 3.72618 14.2743 3.99447C14.452 4.26276 14.7042 4.47324 15 4.6C15.3016 4.73312 15.6362 4.77282 15.9606 4.714C16.285 4.65519 16.5843 4.50054 16.82 4.27L16.88 4.21C17.0657 4.02405 17.2863 3.87653 17.5291 3.77588C17.7719 3.67523 18.0322 3.62343 18.295 3.62343C18.5578 3.62343 18.8181 3.67523 19.0609 3.77588C19.3037 3.87653 19.5243 4.02405 19.71 4.21C19.896 4.39575 20.0435 4.61632 20.1441 4.85912C20.2448 5.10192 20.2966 5.36217 20.2966 5.625C20.2966 5.88783 20.2448 6.14808 20.1441 6.39088C20.0435 6.63368 19.896 6.85425 19.71 7.04L19.65 7.1C19.4195 7.33568 19.2648 7.63502 19.206 7.95941C19.1472 8.28381 19.1869 8.61838 19.32 8.92V9C19.4468 9.29577 19.6572 9.54802 19.9255 9.72569C20.1938 9.90337 20.5082 9.99872 20.83 10H21C21.5304 10 22.0391 10.2107 22.4142 10.5858C22.7893 10.9609 23 11.4696 23 12C23 12.5304 22.7893 13.0391 22.4142 13.4142C22.0391 13.7893 21.5304 14 21 14H20.91C20.5882 14.0013 20.2738 14.0966 20.0055 14.2743C19.7372 14.452 19.5268 14.7042 19.4 15Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <img src="@/assets/icons/Profile pic.png" alt="Profile" class="profile-pic-header" />
        </div>
        <button class="add-new-btn" @click="showAddModal = true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 5V19M5 12H19" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>Add new</span>
        </button>
      </div>
      </div>
      <div class="horizontal-line horizontal-line-bottom"></div>
    </div>

    <div class="contacts-list">
      <div v-if="filteredContacts.length === 0" class="empty-state">
        <p>No contacts yet. Click 'Add Contact' to get started!</p>
      </div>
      <div
        v-for="contact in filteredContacts"
        :key="contact.id"
        class="contact-item"
        @mouseleave="handleContactMouseLeave(contact.id)"
      >
        <div class="contact-info" @click="handleEdit(contact)">
          <div class="profile-pic">
            <img
              v-if="contact.profilePicture"
              :src="contact.profilePicture"
              :alt="`${contact.firstName} ${contact.lastName}`"
            />
            <div v-else class="profile-pic-placeholder">
              {{ initials(contact) }}
            </div>
          </div>
          <div class="name-phone">
            <p class="name">{{ fullName(contact) }}</p>
            <p class="phone">{{ contact.phone || 'No phone' }}</p>
          </div>
        </div>
        <div class="contact-actions">
          <button class="action-btn" @click.stop>
            <img src="@/assets/icons/Mute.png" alt="Mute" />
          </button>
          <button class="action-btn" @click.stop>
            <img src="@/assets/icons/Call.png" alt="Call" />
          </button>
          <div class="options-menu-wrapper">
            <button class="action-btn" @click.stop="toggleOptionsMenu(contact.id)">
              <img src="@/assets/icons/Vector.png" alt="Options" />
            </button>
            <div 
              v-if="openOptionsMenuId === contact.id" 
              class="options-menu"
              @mouseleave="closeOptionsMenu()"
            >
              <button class="menu-item" @click.stop="handleEdit(contact); closeOptionsMenu()">
                <img src="@/assets/icons/Settings.png" alt="Edit" class="menu-icon" />
                <span>Edit</span>
              </button>
              <button class="menu-item" @click.stop="handleFavourite(contact); closeOptionsMenu()">
                <img src="@/assets/icons/Favourite.png" alt="Favourite" class="menu-icon" />
                <span>Favourite</span>
              </button>
              <button class="menu-item" @click.stop="handleDelete(contact); closeOptionsMenu()">
                <img src="@/assets/icons/Delete.png" alt="Remove" class="menu-icon" />
                <span>Remove</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <ContactModal
      v-if="showAddModal || editingContact"
      :contact="editingContact"
      @close="closeModal"
      @save="handleSave"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useContactsStore, type Contact } from '@/stores/contacts'
import ContactModal from '@/components/ContactModal.vue'

const contactsStore = useContactsStore()
const showAddModal = ref(false)
const editingContact = ref<Contact | null>(null)
const openOptionsMenuId = ref<string | null>(null)

// Load contacts when component mounts and setup click outside listener
onMounted(() => {
  contactsStore.loadContacts()
  document.addEventListener('click', (e) => closeOptionsMenu(e))
})

const filteredContacts = computed(() => {
  return contactsStore.contacts
})

const fullName = (contact: Contact) => {
  return `${contact.firstName} ${contact.lastName}`.trim()
}

const initials = (contact: Contact) => {
  const first = contact.firstName[0] || ''
  const last = contact.lastName[0] || ''
  return `${first}${last}`.toUpperCase()
}

const handleEdit = (contact: Contact) => {
  editingContact.value = contact
}

const handleSave = async (contactData: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>, pictureFile?: File) => {
  try {
    if (editingContact.value) {
      await contactsStore.updateContact(editingContact.value.id, contactData, pictureFile)
    } else {
      await contactsStore.addContact(contactData, pictureFile)
    }
    closeModal()
  } catch (error) {
    // Error is already handled in the store, but show user-friendly message
    const errorMessage = error instanceof Error ? error.message : 'Failed to save contact'
    console.error('Failed to save contact:', error)
    alert(`Error: ${errorMessage}`)
  }
}

const closeModal = () => {
  showAddModal.value = false
  editingContact.value = null
}

const toggleOptionsMenu = (contactId: string) => {
  if (openOptionsMenuId.value === contactId) {
    openOptionsMenuId.value = null
  } else {
    openOptionsMenuId.value = contactId
  }
}

const closeOptionsMenu = (event?: Event) => {
  // Don't close if clicking on the menu or button
  if (event) {
    const target = event.target as HTMLElement
    if (target.closest('.options-menu') || target.closest('.options-menu-wrapper')) {
      return
    }
  }
  openOptionsMenuId.value = null
}

const handleContactMouseLeave = (contactId: string) => {
  // Close the menu when mouse leaves the contact item
  if (openOptionsMenuId.value === contactId) {
    openOptionsMenuId.value = null
  }
}

const handleFavourite = (contact: Contact) => {
  // TODO: Implement favourite functionality
  console.log('Favourite contact:', contact)
}

const handleDelete = async (contact: Contact) => {
  if (confirm(`Are you sure you want to remove ${fullName(contact)}?`)) {
    try {
      await contactsStore.deleteContact(contact.id)
    } catch (error) {
      // Error is already handled in the store
      console.error('Failed to delete contact:', error)
    }
  }
}

// Cleanup click outside listener
onUnmounted(() => {
  document.removeEventListener('click', closeOptionsMenu)
})
</script>

<style scoped>
.home-view {
  min-height: 100vh;
  background: #141414;
  padding: 96px 0;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* Back button */
.back-button {
  position: fixed;
  left: calc(50% - 375px - 32px - 24px);
  top: calc(96px + 24px + 24px);
  transform: translateY(-50%);
  width: 24px;
  height: 24px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
}

.back-button img {
  width: 24px;
  height: 24px;
  object-fit: contain;
}

/* Light mode button */
.light-mode-button {
  position: fixed;
  left: calc(50% + 375px + 32px + 24px);
  top: calc(96px + 24px + 24px);
  transform: translateY(-50%);
  width: 24px;
  height: 24px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
}

.light-mode-button img {
  width: 24px;
  height: 24px;
  object-fit: contain;
}

/* Vertical lines with 24px margin before title and after button */
/* Distance between lines: 750px */
.contacts-headline-wrapper::before {
  content: '';
  position: fixed;
  left: calc(50% - 375px);
  top: 0;
  bottom: 0;
  width: 1px;
  background: #282828;
  z-index: 1;
  pointer-events: none;
}

.contacts-headline-wrapper::after {
  content: '';
  position: fixed;
  left: calc(50% + 375px);
  top: 0;
  bottom: 0;
  width: 1px;
  background: #282828;
  z-index: 1;
  pointer-events: none;
}

.contacts-headline-wrapper {
  position: relative;
  width: 100%;
  margin-bottom: 24px;
}

.horizontal-line {
  position: absolute;
  left: 0;
  right: 0;
  height: 1px;
  background: #282828;
  z-index: 1;
}

.horizontal-line-top {
  top: 0;
}

.horizontal-line-bottom {
  bottom: 0;
}

.contacts-headline {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 750px;
  margin: 0 auto;
  padding: 24px;
  position: relative;
  border-left: 1px solid #282828;
  border-right: 1px solid #282828;
}

.title {
  font-family: 'Glysa', sans-serif;
  font-weight: 500;
  font-style: normal;
  font-size: 32px;
  line-height: 48px;
  letter-spacing: 0%;
  color: #ffffff;
  margin: 0;
}

.buttons {
  display: flex;
  gap: 24px;
  align-items: center;
}

.secondary-buttons {
  display: flex;
  gap: 8px;
  align-items: center;
}

.icon-btn {
  width: 40px;
  height: 40px;
  padding: 8px;
  background: transparent;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.profile-pic-header {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
  margin-left: 16px;
}

.icon-btn:hover {
  background: rgba(255, 255, 255, 0.05);
}

.icon-btn svg {
  width: 24px;
  height: 24px;
}

.add-new-btn {
  height: 40px;
  padding: 8px 16px 8px 12px;
  border: 1px solid #3c3c3c;
  border-radius: 1000px;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.04) 100%),
    linear-gradient(180deg, rgba(40, 40, 40, 0.7) 0%, rgba(40, 40, 40, 1) 100%),
    linear-gradient(90deg, rgba(20, 20, 20, 1) 0%, rgba(20, 20, 20, 1) 100%);
  color: #ffffff;
  font-family: 'Lexend Deca', sans-serif;
  font-weight: 400;
  font-style: normal;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0.01em;
  cursor: pointer;
  display: flex;
  gap: 8px;
  align-items: center;
  transition: all 0.2s;
}

.add-new-btn:hover {
  border-color: #4c4c4c;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.06) 100%),
    linear-gradient(180deg, rgba(40, 40, 40, 0.8) 0%, rgba(40, 40, 40, 1) 100%),
    linear-gradient(90deg, rgba(20, 20, 20, 1) 0%, rgba(20, 20, 20, 1) 100%);
}

.add-new-btn svg {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
}

.contacts-list {
  display: flex;
  flex-direction: column;
  gap: 0;
  width: 750px;
  max-width: 100%;
}

.contact-item {
  height: 64px;
  padding: 0 16px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.contact-info {
  display: flex;
  gap: 16px;
  align-items: center;
  height: 100%;
  position: relative;
  flex: 1;
  cursor: pointer;
}

.contact-actions {
  display: none;
  gap: 8px;
  align-items: center;
}

.contact-item:hover .contact-actions {
  display: flex;
}

.action-btn {
  width: 24px;
  height: 24px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.2s;
}

.action-btn:hover {
  opacity: 0.7;
}

.action-btn img {
  width: 24px;
  height: 24px;
  object-fit: contain;
}

.options-menu-wrapper {
  position: relative;
}

.options-menu {
  position: absolute;
  right: 0;
  top: calc(100% + 8px);
  background: #1e1e1e;
  border: 1px solid #282828;
  border-radius: 8px;
  min-width: 120px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  z-index: 10;
  overflow: hidden;
}

.menu-item {
  width: 100%;
  padding: 12px 16px;
  background: transparent;
  border: none;
  text-align: left;
  font-family: 'Lexend Deca', sans-serif;
  font-weight: 400;
  font-style: normal;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0.01em;
  color: #ffffff;
  cursor: pointer;
  transition: background 0.2s;
  display: flex;
  align-items: center;
  gap: 12px;
}

.menu-item:hover {
  background: rgba(255, 255, 255, 0.05);
}

.menu-item:not(:last-child) {
  border-bottom: 1px solid #282828;
}

.menu-icon {
  width: 20px;
  height: 20px;
  object-fit: contain;
  flex-shrink: 0;
}

.profile-pic {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  flex-shrink: 0;
  overflow: hidden;
}

.profile-pic img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.profile-pic-placeholder {
  width: 100%;
  height: 100%;
  background: #2d2d2d;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Lexend Deca', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #ffffff;
}

.name-phone {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.name {
  font-family: 'Lexend Deca', sans-serif;
  font-weight: 400;
  font-style: normal;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0.01em;
  color: #ffffff;
  margin: 0;
}

.phone {
  font-family: 'Lexend Deca', sans-serif;
  font-weight: 400;
  font-style: normal;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: 0.01em;
  color: rgba(255, 255, 255, 0.56);
  margin: 0;
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  color: rgba(255, 255, 255, 0.56);
  font-family: 'Lexend Deca', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: 14px;
}

@media (max-width: 1440px) {
  .home-view {
    padding: 96px 24px;
  }

  .back-button {
    left: calc(50% - 375px - 32px - 24px);
  }

  .light-mode-button {
    left: calc(50% + 375px + 32px + 24px);
  }

  .contacts-list {
    width: min(750px, calc(100% - 48px));
  }
}

@media (max-width: 1024px) {
  .home-view {
    padding: 96px 24px;
  }

  .back-button {
    left: calc(50% - 375px - 32px - 24px);
  }

  .light-mode-button {
    left: calc(50% + 375px + 32px + 24px);
  }

  .contacts-list {
    width: min(750px, calc(100% - 48px));
  }
}

@media (max-width: 850px) {
  .contacts-headline {
    width: 100%;
    max-width: 750px;
  }

  .contacts-headline::before {
    left: calc(50% - min(375px, calc(50% - 24px)));
  }

  .contacts-headline::after {
    left: calc(50% + min(375px, calc(50% - 24px)));
  }

  .back-button {
    left: calc(50% - min(375px, calc(50% - 24px)) - 32px - 24px);
  }

  .light-mode-button {
    left: calc(50% + min(375px, calc(50% - 24px)) + 32px + 24px);
  }

  .contacts-list {
    width: 100%;
  }
}

@media (max-width: 768px) {
  .home-view {
    padding: 48px 24px;
  }

  .back-button {
    top: calc(48px + 24px + 24px);
  }

  .light-mode-button {
    top: calc(48px + 24px + 24px);
  }

  .contacts-headline {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
}
</style>
