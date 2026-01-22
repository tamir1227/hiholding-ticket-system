export default defineEventHandler(async (event) => {
  // 1. Өгөгдөл унших
  const body = await readBody(event);
  const { phone, password } = body;

  // 2. Баталгаажуулалт (Validation) - Хамгийн найдвартай энгийн арга
  if (!phone || !/^\d{8}$/.test(phone)) {
    throw createError({
      statusCode: 400,
      message: "Утасны дугаар буруу байна (8 оронтой тоо бичнэ үү)",
    });
  }

  if (!password || password.length < 3) {
    throw createError({
      statusCode: 400,
      message: "Нууц үгээ оруулна уу",
    });
  }

  // 3. Туршилтын шалгалт (Mock DB Check)
  // Ирээдүйд: const user = await prisma.user.findFirst({ where: { phone } })
  if (phone === '88888888"' && password === "123") {
    // Cookie тохируулах (Аюулгүй байдал)
    setCookie(event, "auth_token", "secure-token-phone-login", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24, // 1 өдөр
      path: "/",
    });

    return {
      success: true,
      user: {
        id: 1,
        name: "Админ",
        phone: phone,
        role: "ADMIN",
      },
    };
  }

  // 4. Мэдээлэл таарахгүй үед
  throw createError({
    statusCode: 401,
    message: "Утасны дугаар эсвэл нууц үг буруу!",
  });
});
