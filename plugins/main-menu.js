import moment from "moment-timezone"
import fetch from "node-fetch"
import { prepareWAMessageMedia, generateWAMessageFromContent, proto } from "@whiskeysockets/baileys"

// ✦ Arcanos del tema Cuervo Géminis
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

// Nodos binarios que WhatsApp exige para entregar mensajes interactivos
function interactiveNodes(jid, ai = true) {
  const nodes = [
    {
      tag: 'biz',
      attrs: {},
      content: [
        {
          tag: 'interactive',
          attrs: { type: 'native_flow', v: '1' },
          content: [
            { tag: 'native_flow', attrs: { v: '9', name: 'mixed' } },
          ],
        },
      ],
    },
  ];
  if (ai && !String(jid).endsWith('@g.us')) {
    nodes.push({ tag: 'bot', attrs: { biz_bot: '1' } });
  }
  return nodes;
}

// Genera un contacto falso con miniatura
async function makeFkontak() {
  try {
    const res = await fetch('https://files.catbox.moe/kjg1hi.jpg', { signal: AbortSignal.timeout(8000) })
    const thumb = Buffer.from(await res.arrayBuffer())
    return {
      key: { participants: '0@s.whatsapp.net', remoteJid: 'status@broadcast', fromMe: false, id: 'Cuervo' },
      message: { locationMessage: { name: 'Cuervo Géminis ♊', jpegThumbnail: thumb } },
      participant: '0@s.whatsapp.net'
    }
  } catch {
    return null
  }
}

let handler = async (m, { conn, args, command }) => {
  try {
    global.namecanal = 'Cuervo Géminis ♊'
    global.canal = 'https://whatsapp.com/channel/0029VbEKhxPEgGfPhSS86s2m'
    global.idcanal = '0029VbEKhxPEgGfPhSS86s2m'

    const cuervoVideos = [
      "https://files.catbox.moe/vgmwfj.mp4",
      "https://files.catbox.moe/vgmwfj.mp4"
    ]
    const randomVideo = cuervoVideos[Math.floor(Math.random() * cuervoVideos.length)]

    const fkontak = (await makeFkontak()) || m

    // CATEGORÍAS
    let categories = {}
    Object.values(global.plugins || {})
      .filter(p => p?.help)
      .forEach(plugin => {
        let tags = plugin.tags || ['Otros']
        for (let tag of tags) {
          if (!categories[tag]) categories[tag] = []
          for (const h of plugin.help.map(h => String(h).split(' ')[0])) {
            if (h && !categories[tag].includes(h)) categories[tag].push(h)
          }
        }
      })

    // Categoría seleccionada: menu <categoria>
    if (args[0]) {
      const key = Object.keys(categories).find(c => c.toLowerCase() === String(args[0]).toLowerCase())
      if (key) {
        const a = arcano()
        const comandos = categories[key].map(cmd => `  ✧  ${cmd}`).join('\n')
        let text = `${LINEA}

  🖤  CUERVO GÉMINIS  ♊
  Arcano ${a.n} · ${a.nombre}

${LINEA}

  Categoría · ${key}

${comandos || '  No hay comandos en esta categoría.'}

${LINEA2}
  “${a.frase}”
${LINEA}`
        return conn.sendMessage(m.chat, { text }, { quoted: fkontak })
      }
    }

    // Datos del sistema
    let uptimeSec = process.uptime()
    let h = Math.floor(uptimeSec / 3600)
    let mnt = Math.floor((uptimeSec % 3600) / 60)
    let s = Math.floor(uptimeSec % 60)
    let uptimeStr = `${h}h ${mnt}m ${s}s`

    let botName = global.botname || "Cuervo Géminis"
    let rolBot = conn.user.jid === global.conn.user.jid
      ? "Bot Principal"
      : "Sub Bot"

    const a = arcano()
    const catList = Object.keys(categories)
      .map(cat => `  ✧  ${cat}  (${categories[cat].length})`)
      .join('\n')

    const headerText = `${LINEA}

  🖤  CUERVO GÉMINIS  ♊
  Arcano ${a.n} · ${a.nombre}

${LINEA}

  Bot      · ${botName}
  Rol      · ${rolBot}
  Tiempo   · ${uptimeStr}
  Hora     · ${moment.tz('America/Bogota').format('HH:mm:ss')}
  Fecha    · ${moment.tz('America/Bogota').format('DD/MM/YYYY')}

${LINEA}

  Canal    · ${global.namecanal}
  Enlace   · ${global.canal}

${LINEA2}

  CATEGORÍAS

${catList || '  No hay categorías.'}

${LINEA}`

    // VIDEO (si falla la subida, seguimos sin video para no bloquear el menú)
    let mediaHeader = null
    try {
      mediaHeader = await prepareWAMessageMedia(
        { video: { url: randomVideo }, gifPlayback: false },
        { upload: conn.waUploadToServer }
      )
    } catch (e) {
      console.error("menu: no se pudo preparar el video:", e?.message || e)
    }
    const videoMsg = mediaHeader?.videoMessage || null

    // Lista de categorías (botones)
    const rows = Object.keys(categories).map(cat => ({
      title: `✧ ${cat}`,
      description: `Arcanos de ${cat}`,
      id: `.menu ${cat}`
    }))

    const buttons = [
      {
        name: "single_select",
        buttonParamsJson: JSON.stringify({
          title: "Elige tu arcano",
          sections: [{ title: "Cuervo Géminis ♊", rows }]
        })
      }
    ]

    const msgSend = generateWAMessageFromContent(
      m.chat,
      {
        viewOnceMessage: {
          message: {
            messageContextInfo: {
              deviceListMetadata: {},
              deviceListMetadataVersion: 2,
            },
            interactiveMessage: proto.Message.InteractiveMessage.create({
              header: proto.Message.InteractiveMessage.Header.create({
                title: "🖤 CUERVO GÉMINIS ♊",
                hasMediaAttachment: !!videoMsg,
                ...(videoMsg ? { videoMessage: videoMsg } : {}),
              }),
              body: proto.Message.InteractiveMessage.Body.create({
                text: `${headerText}\n\n  Escribe  menu <categoría>  para abrir un arcano.\n\n${LINEA2}\n  “${a.frase}”\n${LINEA}`,
              }),
              footer: proto.Message.InteractiveMessage.Footer.create({
                text: "Cuervo Géminis · Arcanos",
              }),
              nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                buttons,
                messageParamsJson: "",
              }),
            }),
          },
        },
      },
      { userJid: conn.user?.id, quoted: fkontak }
    )

    await conn.relayMessage(m.chat, msgSend.message, {
      messageId: msgSend.key.id,
      additionalNodes: interactiveNodes(m.chat, true),
    })
    console.log("MENU_ENVIADO", m.chat)
  } catch (e) {
    console.error(e)
    m.reply("Error al abrir el menú.")
  }
}

handler.command = /^menu$/i
export default handler
