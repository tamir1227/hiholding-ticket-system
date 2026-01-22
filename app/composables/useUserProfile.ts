// composables/useUserProfile.ts
export const useUserProfile = () => {
  return useState('userProfile', () => ({
    name: 'Админ',
    email: 'admin@zeroone.mn',
    jobTitle: 'Албан тушаалгүй',
    phone: '99119911',
    avatar: 'https://avatars.githubusercontent.com/u/739984?v=4',
  }))
}
