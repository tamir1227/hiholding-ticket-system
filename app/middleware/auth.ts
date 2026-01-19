export default defineNuxtRouteMiddleware((to, from) => {
  // Таны сая бичсэн useAuth-г энд дуудаж ашиглана
  const { user } = useAuth();

  // Хэрэв хэрэглэгч нэвтрээгүй (user хоосон) бол Login руу шиднэ
  if (!user.value) {
    return navigateTo("/login");
  }
});
