export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  // Баталгаажуулалт
  if (!body.title) {
    throw createError({ statusCode: 400, message: "Гарчиг оруулна уу" });
  }

  // Mock хариу (Бааз руу хадгалсан дүр үзүүлж байна)
  const newTicket = {
    id: Date.now(),
    title: body.title,
    description: body.description || "",
    status: "OPEN",
    createdAt: new Date().toISOString(),
  };

  return {
    success: true,
    message: "Хүсэлт амжилттай бүртгэгдлээ",
    data: newTicket,
  };
});
