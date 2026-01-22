export default defineEventHandler((event) => {
  // Энд ирээдүйд: const tickets = await prisma.ticket.findMany() гэж бичнэ.

  return [
    {
      id: 101,
      title: "Интернэт тасарлаа",
      description: "Өглөөнөөс хойш Wi-Fi орохгүй байна.",
      status: "OPEN", // open, in_progress, solved
      priority: "HIGH",
      createdAt: "2024-03-15T09:00:00.000Z",
      sender: { name: "Батаа", department: "Маркетинг" },
    },
    {
      id: 102,
      title: "Принтер хор дууссан",
      description: "Санхүүгийн өрөөний принтер.",
      status: "IN_PROGRESS",
      priority: "MEDIUM",
      createdAt: "2024-03-14T14:30:00.000Z",
      sender: { name: "Сараа", department: "Санхүү" },
    },
  ];
});
