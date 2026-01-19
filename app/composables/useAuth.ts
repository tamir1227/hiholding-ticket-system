export const useAuth = () => {
  // 1. useCookie ашиглана (Refresh хийхэд мэдээлэл устахгүй)
  const user = useCookie<any | null>("auth_user", {
    default: () => null,
    watch: true, // Cookie өөрчлөгдөхөд автоматаар шинэчлэгдэнэ
    maxAge: 60 * 60 * 24, // 1 өдөр хадгалах
  });

  // 2. Нэвтрэх функц
  const login = (userData: any) => {
    user.value = userData;
  };

  // 3. Гарах функц
  const logout = () => {
    user.value = null;
    // Middleware автоматаар login руу шидэх тул энд заавал navigateTo бичих албагүй ч
    // давхар баталгаажуулж бичиж болно.
    return navigateTo("/login");
  };

  // 4. Initialize (Хэрэгтэй үед дуудаж болно)
  const initializeAuth = () => {
    if (user.value) {
      console.log("Хэрэглэгч нэвтэрсэн байна:", user.value.name);
    }
  };

  return {
    user,
    login,
    logout,
    initializeAuth,
  };
};
