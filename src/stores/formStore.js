import { defineStore } from 'pinia'

export const useFormStore = defineStore('form', {
  state: () => ({
    formData: {
      firstName: '',
      dob: '',
      height: 160,
      gender: null,
      sexuality: null,
      languages: [],
      lookingFor: [],
      sign: null,
      education: '',
    },
  }),
  actions: {
    setField(key, value) {
      this.formData[key] = value
    },
    resetForm() {
      this.formData = {
        lookingFor: '',
        bio: '',
        education: '',
        languages: [],
      }
    },
  },
})
