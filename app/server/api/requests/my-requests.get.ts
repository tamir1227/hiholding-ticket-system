import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const userCookie = getCookie(event, 'user-data')
  if (!userCookie) {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
  }

  const user = JSON.parse(userCookie)
  const myId = user.id
  const myOrgId = user.organization_id

  // 1. МИНИЙ ИЛГЭЭСЭН (Sent) - Би бусад руу явуулсан
  const sentRequests = await prisma.requests.findMany({
    where: {
      sender_user_id: myId,
    },
    include: {
      organization: true, // Хүлээн авагч байгууллагын нэр
    },
    orderBy: { created_at: 'desc' },
  })

  // 2. НАДАД ИРСЭН (Incoming) - Манай байгууллага руу эсвэл над руу ирсэн
  const incomingRequests = await prisma.requests.findMany({
    where: {
      AND: [
        {
          OR: [
            { target_organization_id: myOrgId }, // Манай байгууллага руу ирсэн
            { assigned_user_id: myId }, // Эсвэл надад хуваарилсан
          ],
        },
        {
          NOT: { sender_user_id: myId }, // Өөрийн илгээснийг хасах
        },
      ],
    },
    include: {
      users_requests_sender_user_idTousers: {
        // Илгээгчийн мэдээлэл
        select: { username: true, image: true },
      },
    },
    orderBy: { created_at: 'desc' },
  })

  return {
    sent: sentRequests,
    incoming: incomingRequests,
  }
})
