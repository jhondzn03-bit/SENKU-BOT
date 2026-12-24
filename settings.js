import { watchFile, unwatchFile } from "fs"
import chalk from "chalk"
import { fileURLToPath } from "url"
import fs from "fs"
import path from "path"

global.botNumber = ""
global.owner = ["573133374132" , "51900373696", "50375638328"]
global.suittag = [""]
global.prems = []
global.id_canal = ["0029VbEKhxPEgGfPhSS86s2m"]
global.name_canal = ["♊ Cuervo Géminis 🖤🐦‍⬛🌑"]
global.canal = "https://whatsapp.com/channel/0029VbEKhxPEgGfPhSS86s2m"
global.rcanal = true

global.libreria = "𝐁𝐑𝐀𝐈𝐋𝐄𝐘𝐒"
global.vs = "7.0"
global.nameqr = "Cuervo Géminis"
global.sessions = "Sessions/Principal"
global.jadi = "Sessions/SubBot"
global.duckJadibts = true
global.apiadonix = 'https://apiadonix.kozow.com'
global.mayapi = 'https://mayapi.ooguy.com'
global.rapidapiKey = 'af11563abemshfa1b96b74c5d44ep1dcb7ajsnb5ab0d38ef96'
global.ffstalk_key = 'fgsiapi-2d090761-6d'
global.ch = {
ch1: "0029VbEKhxPEgGfPhSS86s2m"
}

global.api = "free_key"

export const defaultSettings = {
    botname: "Cuervo Géminis",
    textbot: "Cuervo Géminis",
    dev: "Cuervo Géminis",
    author: "Cuervo Géminis 🖤🐦‍⬛🌑♊",
    etiqueta: "Cuervo Géminis",
    currency: "1",
    banner: "https://files.catbox.moe/v8bvm3.jpg",
    icono: "https://files.catbox.moe/hoyzld.jpg"
}

Object.assign(global, defaultSettings)

function leerSubBotConfig(senderBotNumber) {
    const configPath = path.join(global.jadi, senderBotNumber, 'config.json')
    if (fs.existsSync(configPath)) {
        try {
            const data = JSON.parse(fs.readFileSync(configPath, 'utf-8'))
            return {
                name: data.name || defaultSettings.botname,
                banner: data.banner || defaultSettings.banner,
                video: data.video || null
            }
        } catch (e) {
            console.error("Error leyendo config subbot:", e)
        }
    }
    return { name: defaultSettings.botname, banner: defaultSettings.banner, video: null }
}


global.setSubBotData = (conn) => {
    const senderBotNumber = conn.user.jid.split('@')[0]
    const subBotData = leerSubBotConfig(senderBotNumber)
    global.botname = subBotData.name
    global.banner = subBotData.banner
    global.video = subBotData.video
}


let file = fileURLToPath(import.meta.url)
watchFile(file, () => {
    unwatchFile(file)
    console.log(chalk.redBright("Update 'settings.js'"))
    import(`${file}?update=${Date.now()}`)
})
