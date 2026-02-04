require('dotenv').config();
const { Client, GatewayIntentBits, Collection } = require('discord.js');
const fs = require('fs');
const path = require('path');
const logger = require('./utils/logger');

// Criação do Cliente com intents necessárias para moderação e leitura de membros
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.MessageContent
    ]
});

// Coleção para comandos
client.commands = new Collection();

// Carregar Handlers
const handlersPath = path.join(__dirname, 'handlers');
const handlerFiles = fs.readdirSync(handlersPath).filter(file => file.endsWith('.js'));

for (const file of handlerFiles) {
    const handler = require(`./handlers/${file}`);
    if (typeof handler === 'function') {
        handler(client);
    } else {
        logger.info(`Ignorando handler não-funcional: ${file}`);
    }
}

// Tratamento de erros globais (evita que o bot caia por erro bobo)
process.on('unhandledRejection', (reason, promise) => {
    logger.error('Unhandled Rejection at:', promise);
    console.error('Reason:', reason);
});

client.login(process.env.DISCORD_TOKEN);
