export const useCompanies = () => {
  // State-ийн нэрийг мөн адил 'companies-list' болголоо
  const companies = useState('companies-list', () => [
    { id: 1, name: 'Zero-One', email: 'contact@zeroone.mn' },
    { id: 2, name: 'HiBox', email: 'contact@hibox.mn' },
  ])

  // Шинэ компани нэмэх функц
  const addCompany = (companyData: {
    name: string
    email: string
    phone: string
    address: string
  }) => {
    companies.value.push({
      id: Date.now(),
      ...companyData,
    })
  }

  return {
    companies,
    addCompany,
  }
}
