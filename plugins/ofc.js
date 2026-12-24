let handler = async (m, { conn }) => {
  try {
    // 🔹 Datos oficiales
    global.namecanal = '♊ Cuervo Géminis 🖤🐦‍⬛🌑'
    global.canal = 'https://whatsapp.com/channel/0029VbEKhxPEgGfPhSS86s2m'
    global.idcanal = '0029VbEKhxPEgGfPhSS86s2m'
    global.ownername = 'Cuervo Géminis 🖤🐦‍⬛🌑♊'
    global.ownernum = '50375638328'
    global.grupoofc = 'https://chat.whatsapp.com/DZfx8mdUZ154oZSr27iXDj'
    global.comunidadofc = 'https://chat.whatsapp.com/HAkWFmX6XnCEBpZMUwymSj'

    let info = `
╭─⬣「 *INFORMACIÓN OFICIAL* 」⬣
│ 📢 *Canal:* ${global.namecanal}
│ 🔗 ${global.canal}
│ 👑 *Owner:* ${global.ownername}
│ 📞 *Número:* wa.me/${global.ownernum}
│ 👥 *Grupo Oficial:* ${global.grupoofc}
│ 🌐 *Comunidad Oficial:* ${global.comunidadofc}
╰───────────────────⬣`

    await conn.sendMessage(m.chat, { text: info }, { quoted: m })
  } catch (e) {
    console.error(e)
    m.reply('⚠️ Error al mostrar la información oficial.')
  }
}

handler.command = /^(info|oficial|canal|owner|creador)$/i
export default handler
