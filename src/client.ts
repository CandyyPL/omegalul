import { Client, Collection, Events, GatewayIntentBits } from 'discord.js';

export function loadClient() {
  const client = new Client({
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildMessages,
      GatewayIntentBits.MessageContent,
    ],
  });

  client.commands = new Collection();

  client.on(Events.InteractionCreate, (interaction) => {
    console.log(`💬 User ${interaction.user.username} used ${interaction}`);
  });

  return client;
}
