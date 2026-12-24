import { WAMessageStubType } from '@whiskeysockets/baileys'
import chalk from 'chalk'
import { watchFile } from 'fs'

const terminalImage = global.opts['img'] ? require('terminal-image') : ''
const urlRegex = (await import('url-regex-safe')).default({ strict: false })

export default async function (m, conn = { user: {} }) {
let _name = await conn.getName(m.sender)
let sender = '+' + m.sender.replace('@s.whatsapp.net', '') + (_name ? ' ~ ' + _name : '')
let chat = await conn.getName(m.chat)
let img
try {
if (global.opts['img'])
img = /sticker|image/gi.test(m.mtype) ? await terminalImage.buffer(await m.download()) : false
} catch (e) {
console.error(e)
}
let filesize = (m.msg ?
m.msg.vcard ?
m.msg.vcard.length :
m.msg.fileLength ?
m.msg.fileLength.low || m.msg.fileLength :
m.msg.axolotlSenderKeyDistributionMessage ?
m.msg.axolotlSenderKeyDistributionMessage.length :
m.text ?
m.text.length :
0
: m.text ? m.text.length : 0) || 0

let user = global.db.data.users[m.sender]
let chatName = chat ? (m.isGroup ? 'Grupo ~ ' + chat : 'Privado ~ ' + chat) : ''
let me = '+' + (conn.user?.jid || '').replace('@s.whatsapp.net', '')
const userName = conn.user.name || conn.user.verifiedName || "Desconocido"
if (m.sender === conn.user?.jid) return
console.log(`${chalk.hex('#FE0041').bold('╭────────────────────────────────···')}
${chalk.hex('#FE0041').bold('│')}${chalk.redBright('Bot:')} ${chalk.greenBright(me)} ~ ${chalk.magentaBright(userName)} ${global.conn.user.jid === conn.user.jid ? chalk.cyanBright('(Principal)') : chalk.cyanBright('(Sub-Bot)')}
${chalk.hex('#FE0041').bold('│')}${chalk.yellowBright('Fecha:')} ${chalk.blueBright(new Date(m.messageTimestamp ? 1000 * (m.messageTimestamp.low || m.messageTimestamp) : Date.now()).toLocaleDateString("es-ES", { timeZone: "America/Mexico_City", day: 'numeric', month: 'long', year: 'numeric' }))}
${chalk.hex('#FE0041').bold('│')}${chalk.greenBright('Tipo de evento:')} ${chalk.redBright(m.messageStubType ? WAMessageStubType[m.messageStubType] : 'Ninguno')}
${chalk.hex('#FE0041').bold('│')}${chalk.yellowBright('Remitente:')} ${chalk.greenBright(sender)}
${chalk.hex('#FE0041').bold('│')}${chalk.magentaBright('Chat:')} ${chalk.cyanBright(chatName)}
${chalk.hex('#FE0041').bold('│')}${chalk.blueBright('Tipo:')} ${chalk.yellowBright(m.mtype)}
${chalk.hex('#FE0041').bold('│')}${chalk.greenBright('Tamaño:')} ${chalk.redBright(filesize + ' B')}
${chalk.hex('#FE0041').bold('│')}${chalk.cyanBright('Texto:')} ${chalk.white(m.text || m.caption || '')}
${chalk.hex('#FE0041').bold('╰────────────────────────────────···')}`)
}