// composables/useCompanies.ts
export type Department = {
  id: string | number
  name: string
}

export type Company = {
  id: number | string
  name: string
  email: string
  phone: string
  address: string
  department: Department[]
}

export const useCompanies = () => {
  // useState ашиглан глобал state үүсгэх
  const companies = useState<Company[]>('companies', () => [
    {
      id: 1,
      name: 'Zero-One',
      email: 'contact@zeroone.mn',
      phone: '77112233',
      address: 'УБ хот, СБД',
      department: [
        { id: 1, name: 'IT' },
        { id: 2, name: 'Sales' },
      ],
    },
    {
      id: 2,
      name: 'HiBox',
      email: 'info@hibox.mn',
      phone: '88990011',
      address: 'УБ хот, ХУД',
      department: [
        { id: 3, name: 'Sales' },
        { id: 4, name: 'Marketing' },
      ],
    },
  ])

  // Компани нэмэх
  const addCompany = (company: Omit<Company, 'id'>) => {
    const newCompany: Company = {
      ...company,
      id: Date.now(),
      department: company.department || [],
    }
    companies.value = [...companies.value, newCompany]
  }

  // Компани шинэчлэх
  const updateCompany = (id: string | number, data: Partial<Company>) => {
    const index = companies.value.findIndex((c) => c.id === id || c.name === id)
    if (index !== -1) {
      companies.value = companies.value.map((c, i) =>
        i === index ? { ...c, ...data } : c,
      )
    }
  }

  // Компани устгах
  const deleteCompany = (id: string | number) => {
    companies.value = companies.value.filter(
      (c) => c.id !== id && c.name !== id,
    )
  }

  // Хэлтэс нэмэх
  const addDepartment = (companyId: string | number, deptName: string) => {
    const index = companies.value.findIndex(
      (c) => c.id === companyId || c.name === companyId,
    )

    if (index !== -1) {
      const newDept: Department = {
        id: Date.now(),
        name: deptName,
      }

      // Шинэ массив үүсгэж reactivity-г идэвхжүүлэх
      companies.value = companies.value.map((company, i) => {
        if (i === index) {
          return {
            ...company,
            department: [...(company.department || []), newDept],
          }
        }
        return company
      })

      return newDept
    }
    return null
  }

  // Хэлтэс шинэчлэх
  const updateDepartment = (
    companyId: string | number,
    deptId: string | number,
    newName: string,
  ) => {
    const companyIndex = companies.value.findIndex(
      (c) => c.id === companyId || c.name === companyId,
    )

    if (companyIndex !== -1) {
      companies.value = companies.value.map((company, i) => {
        if (i === companyIndex) {
          return {
            ...company,
            department: company.department.map((dept) =>
              dept.id === deptId ? { ...dept, name: newName } : dept,
            ),
          }
        }
        return company
      })
    }
  }

  // Хэлтэс устгах
  const deleteDepartment = (
    companyId: string | number,
    deptId: string | number,
  ) => {
    const companyIndex = companies.value.findIndex(
      (c) => c.id === companyId || c.name === companyId,
    )

    if (companyIndex !== -1) {
      companies.value = companies.value.map((company, i) => {
        if (i === companyIndex) {
          return {
            ...company,
            department: company.department.filter((dept) => dept.id !== deptId),
          }
        }
        return company
      })
    }
  }

  // Refresh функц
  const refresh = async () => {
    return Promise.resolve()
  }

  // *** ЧУХАЛ: Бүх функцүүдийг буцаах хэрэгтэй ***
  return {
    companies,
    addCompany,
    updateCompany,
    deleteCompany,
    addDepartment, // ← Энийг шалгаарай
    updateDepartment, // ← Энийг шалгаарай
    deleteDepartment, // ← Энийг шалгаарай
    refresh,
  }
}
