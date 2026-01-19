<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content">
      <div class="info-section">
        <h2 class="title">{{ title }}</h2>

        <div class="profile-section">
          <div class="profile-pic-container">
            <div
              v-if="!profilePicPreview && (!contact?.profilePicture || pictureDeleted)"
              class="profile-pic-placeholder"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z"
                  fill="white"
                  fill-opacity="0.32"
                />
                <path
                  d="M12.0002 14.5C6.99016 14.5 2.91016 17.86 2.91016 22C2.91016 22.28 3.13016 22.5 3.41016 22.5H20.5902C20.8702 22.5 21.0902 22.28 21.0902 22C21.0902 17.86 17.0102 14.5 12.0002 14.5Z"
                  fill="white"
                  fill-opacity="0.32"
                />
              </svg>
            </div>
            <img
              v-else
              :src="profilePicPreview || contact?.profilePicture"
              alt="Profile"
              class="profile-pic"
            />
          </div>
          <div class="profile-actions">
            <input
              ref="fileInput"
              type="file"
              accept="image/*"
              class="file-input"
              @change="handleFileSelect"
            />
            <button
              v-if="!profilePicPreview && (!contact?.profilePicture || pictureDeleted)"
              class="add-picture-btn"
              @click="triggerFileInput"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 13H13V19H11V13H5V11H13V5H15V11H19V13Z" fill="white" />
              </svg>
              <span>Add picture</span>
            </button>
            <div v-else class="edit-picture-buttons">
              <button class="change-picture-btn" @click="triggerFileInput">
                <img src="@/assets/icons/change.png" alt="Change picture" class="change-icon" />
                <span>Change picture</span>
              </button>
              <button class="delete-picture-btn" @click="handleDeletePicture">
                <img src="@/assets/icons/bin.png" alt="Delete" class="delete-icon" />
              </button>
            </div>
          </div>
        </div>

        <div class="text-field">
          <label class="field-label">Name</label>
          <input
            v-model="formData.name"
            type="text"
            class="input-field"
            placeholder="Jamie Wright"
          />
        </div>

        <div class="text-field">
          <label class="field-label">Phone number</label>
          <input
            v-model="formData.phone"
            type="tel"
            class="input-field"
            placeholder="+01 234 5678"
          />
        </div>

        <div class="text-field">
          <label class="field-label">Email address</label>
          <input
            v-model="formData.email"
            type="email"
            class="input-field"
            placeholder="jamie.wright@mail.com"
          />
        </div>
      </div>

      <div class="footer-navigation">
        <button class="btn btn-cancel" @click="$emit('close')">Cancel</button>
        <button class="btn btn-done" @click="handleDone">Done</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import type { Contact } from '@/stores/contacts'

const props = defineProps<{
  contact?: Contact | null
}>()

const emit = defineEmits<{
  close: []
  save: [contact: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>, pictureFile?: File]
}>()

const fileInput = ref<HTMLInputElement | null>(null)
const profilePicPreview = ref<string | null>(null)
const selectedFile = ref<File | null>(null)
const pictureDeleted = ref(false)

const formData = ref({
  name: '',
  phone: '',
  email: ''
})

const title = computed(() => {
  return props.contact ? 'Edit contact' : 'Add contact'
})

watch(
  () => props.contact,
  (contact) => {
    if (contact) {
      formData.value = {
        name: `${contact.firstName} ${contact.lastName}`.trim(),
        phone: contact.phone || '',
        email: contact.email || ''
      }
      profilePicPreview.value = null
      selectedFile.value = null
      pictureDeleted.value = false
    } else {
      formData.value = {
        name: '',
        phone: '',
        email: ''
      }
      profilePicPreview.value = null
      selectedFile.value = null
      pictureDeleted.value = false
    }
  },
  { immediate: true }
)

const triggerFileInput = () => {
  fileInput.value?.click()
}

const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    selectedFile.value = file
    pictureDeleted.value = false
    const reader = new FileReader()
    reader.onload = (e) => {
      profilePicPreview.value = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }
}

const handleDeletePicture = () => {
  profilePicPreview.value = null
  selectedFile.value = null
  pictureDeleted.value = true
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

const handleDone = () => {
  // Validate required fields
  if (!formData.value.name.trim()) {
    alert('Please enter a name')
    return
  }

  if (!formData.value.email.trim()) {
    alert('Please enter an email address')
    return
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(formData.value.email.trim())) {
    alert('Please enter a valid email address')
    return
  }

  // Split name into first and last name
  const nameParts = formData.value.name.trim().split(' ')
  const firstName = nameParts[0] || ''
  const lastName = nameParts.slice(1).join(' ') || ''

  // Determine profile picture: use preview if set, undefined if deleted, or keep existing if editing
  let profilePicture: string | undefined
  if (pictureDeleted.value) {
    // Picture was explicitly deleted
    profilePicture = undefined
  } else if (profilePicPreview.value !== null) {
    // User selected a new picture
    profilePicture = profilePicPreview.value
  } else if (props.contact?.profilePicture) {
    // Keep existing picture when editing (no changes made)
    profilePicture = props.contact.profilePicture
  }

  const contactData: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'> = {
    firstName,
    lastName,
    email: formData.value.email.trim(),
    phone: formData.value.phone.trim() || '',
    profilePicture
  }

  // Pass the selected file if it's a new file (not a preview from existing contact)
  const pictureFile = selectedFile.value || undefined
  emit('save', contactData, pictureFile)
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 24px;
}

.modal-content {
  background: #141414;
  border-radius: 8px;
  width: 100%;
  max-width: 364px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-top: 24px;
  max-height: 90vh;
  overflow-y: auto;
}

.info-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  padding: 0 24px;
}

.title {
  font-family: 'Glysa', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-style: normal;
  font-weight: 500;
  font-size: 24px;
  line-height: 40px;
  color: #ffffff;
  margin: 0;
}

.profile-section {
  display: flex;
  gap: 16px;
  align-items: center;
}

.profile-pic-container {
  position: relative;
  width: 88px;
  height: 88px;
  flex-shrink: 0;
}

.profile-pic-placeholder {
  width: 88px;
  height: 88px;
  border-radius: 50%;
  background: #2d2d2d;
  display: flex;
  align-items: center;
  justify-content: center;
}

.profile-pic {
  width: 88px;
  height: 88px;
  border-radius: 50%;
  object-fit: cover;
}

.profile-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.file-input {
  display: none;
}

.add-picture-btn {
  background: #2d2d2d;
  border: none;
  border-radius: 8px;
  height: 40px;
  padding: 8px 16px 8px 12px;
  display: flex;
  gap: 8px;
  align-items: center;
  cursor: pointer;
  transition: background 0.2s;
}

.add-picture-btn:hover {
  background: #3d3d3d;
}

.add-picture-btn svg {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
}

.add-picture-btn span {
  font-family: 'Lexend Deca', sans-serif;
  font-weight: 400;
  font-style: normal;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0.01em;
  color: #ffffff;
}

.edit-picture-buttons {
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
}

.change-picture-btn {
  height: 40px;
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  background: #2d2d2d;
  font-family: 'Lexend Deca', sans-serif;
  font-weight: 400;
  font-style: normal;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0.01em;
  color: #ffffff;
  cursor: pointer;
  transition: background 0.2s;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 8px;
}

.change-picture-btn .change-icon {
  width: 24px;
  height: 24px;
  aspect-ratio: 1 / 1;
  object-fit: contain;
  flex-shrink: 0;
}

.change-picture-btn:hover {
  background: #3d3d3d;
}

.delete-picture-btn {
  width: 40px;
  height: 40px;
  padding: 8px;
  border: none;
  border-radius: 8px;
  background: #2d2d2d;
  cursor: pointer;
  transition: background 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.delete-picture-btn:hover {
  background: #3d3d3d;
}

.delete-picture-btn .delete-icon {
  width: auto;
  height: 24px;
  aspect-ratio: 12.5 / 16.7;
  object-fit: contain;
  flex-shrink: 0;
}

.text-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
}

.field-label {
  font-family: 'Lexend Deca', sans-serif;
  font-weight: 400;
  font-style: normal;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: 0.01em;
  color: rgba(255, 255, 255, 0.56);
}

.input-field {
  background: #1e1e1e;
  border: 1px solid #282828;
  border-radius: 8px;
  height: 40px;
  padding: 8px 12px;
  font-family: 'Lexend Deca', sans-serif;
  font-weight: 400;
  font-style: normal;
  font-size: 14px;
  line-height: 100%;
  letter-spacing: 0%;
  color: #ffffff;
  width: 100%;
  transition: background-color 0.2s, border-color 0.2s;
}

.input-field::placeholder {
  color: rgba(255, 255, 255, 0.32);
}

.input-field:focus {
  outline: none;
  background: #282828;
  border-color: #414141;
}

.footer-navigation {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  padding: 24px;
  width: 100%;
}

.btn {
  height: 40px;
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  font-family: 'Lexend Deca', sans-serif;
  font-weight: 400;
  font-style: normal;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0.01em;
  color: #ffffff;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-cancel {
  background: transparent;
}

.btn-cancel:hover {
  background: rgba(255, 255, 255, 0.05);
}

.btn-done {
  background: #262626;
}

.btn-done:hover {
  background: #363636;
}
</style>
