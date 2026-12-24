import fetch from 'node-fetch'

export async function before(m, { conn }) {
  try {
    if (!global.banner) return
    const response = await fetch(global.banner, { signal: AbortSignal.timeout(8000) })
    if (!response.ok) return
    const thumbnailBuffer = Buffer.from(await response.arrayBuffer())

    global.rcanal = {
      externalAdReply: {
        title: global.botname,
        body: global.author,
        mediaUrl: 'https://files.catbox.moe/l7u9x3.jpg',
        previewType: "PHOTO",
        thumbnail: thumbnailBuffer,
        sourceUrl: 'https://files.catbox.moe/l7u9x3.jpg',
        mediaType: 1,
        renderLargerThumbnail: false
      }
    }
  } catch (e) {
    // Si falla la descarga del banner, no bloqueamos el comando.
  }
}
