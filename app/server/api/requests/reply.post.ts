import { defineEventHandler, readBody } from 'h3'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  return {
    success: true,
    message: 'Мессеж илгээгдлээ',
    newMessage: {
      text: body.text,
      time: new Date().toISOString(),
      isMe: true,
    },
  }
})
