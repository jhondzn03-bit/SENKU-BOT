// ✦ COMANDO: ping — TEMA ARCANOS · CUERVO GÉMINIS
import moment from 'moment-timezone'

const ARCANOS = [
  { n: "0", nombre: "El Loco", frase: "Todo comienza con un salto al vacío." },
  { n: "I", nombre: "El Mago", frase: "Lo que nombras, existe." },
  { n: "II", nombre: "La Sacerdotisa", frase: "El silencio también responde." },
  { n: "VI", nombre: "Los Enamorados", frase: "Dos voces, un mismo cuervo. Géminis." },
  { n: "IX", nombre: "El Ermitaño", frase: "La luz se encuentra dentro." },
  { n: "XI", nombre: "La Fuerza", frase: "La calma vence al rugido." },
  { n: "XIII", nombre: "La Muerte", frase: "Lo que termina abre paso a lo nuevo." },
  { n: "XVII", nombre: "La Estrella", frase: "Aun de noche, hay una guía." },
  { n: "XVIII", nombre: "La Luna", frase: "Camina sin miedo en la oscuridad." },
  { n: "XXI", nombre: "El Mundo", frase: "El círculo se cierra y vuelve a abrir." }
]

const arcano = () => ARCANOS[Math.floor(Math.random() * ARCANOS.length)]
const LINEA = "────────── ✦ ──────────"
const LINEA2 = "✦ ─────────────────── ✦"

let handler = async (m, { conn }) => {
  try {
    const a = arcano()
    const botName = typeof global.botname === 'string' ? global.botname : 'Cuervo Géminis'
    const uptimeSec = process.uptime()
    const hours = Math.floor(uptimeSec / 3600)
    const minutes = Math.floor((uptimeSec % 3600) / 60)
    const seconds = Math.floor(uptimeSec % 60)
    const uptimeStr = `${hours}h ${minutes}m ${seconds}s`
    const now = moment().tz('America/Bogota').format('YYYY-MM-DD HH:mm:ss')

    const txt = `${LINEA}

  🖤  ESTADO DEL BOT  ♊
  Arcano ${a.n} · ${a.nombre}

${LINEA}

  Nombre   · ${botName}
  Activo   · ${uptimeStr}
  Hora     · ${now}

${LINEA2}
  “${a.frase}”
${LINEA}`

    const sentMsg = await conn.sendMessage(
      m.chat,
      {
        text: txt,
        footer: "Cuervo Géminis · Arcanos",
        buttons: [
          { buttonId: '.menu', buttonText: { displayText: 'Abrir menú' }, type: 1 },
          { buttonId: '.ping', buttonText: { displayText: 'Ping' }, type: 1 }
        ],
        headerType: 1
      },
      { quoted: m }
    )

    // Auto-borrado
    setTimeout(async () => {
      try {
        await conn.sendMessage(m.chat, { delete: sentMsg.key })
      } catch (e) {
        console.log('⚠️ No se pudo borrar el mensaje de ping:', e)
      }
    }, 2 * 60 * 1000)

  } catch (err) {
    console.error(err)
    conn.reply(m.chat, 'Error inesperado en el ping.', m)
  }
}

handler.help = ['ping']
handler.tags = ['info']
handler.command = ['ping', 'p']

export default handler
