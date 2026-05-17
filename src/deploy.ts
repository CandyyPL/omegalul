import { REST, Routes } from 'discord.js';
import { readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { config } from 'dotenv';
import { Command } from '@/types/discord.js';

config();

const __dirname = dirname(fileURLToPath(import.meta.url));

const commands = [];

const categories = readdirSync(join(__dirname, 'commands'));

for (const category of categories) {
  const files = readdirSync(join(__dirname, `commands/${category}`));

  for (const file of files) {
    const { default: command } = await import(`./commands/${category}/${file}`);
    commands.push(command.data.toJSON());
  }
}

const rest = new REST().setToken(process.env.TOKEN!);

await rest.put(
  Routes.applicationGuildCommands(
    process.env.CLIENT_ID!,
    process.env.GUILD_ID!
  ),
  { body: commands }
);

// prod deploy
// await rest.put(
//   Routes.applicationCommands(process.env.CLIENT_ID!),
//   { body: commands }
// );

console.log('🚀 Commands deployed');
