import { Client } from 'discord.js';
import { readdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

export async function loadCommands(client: Client) {
  console.log('Loading commands..');

  const commandsDir = join(__dirname, '../commands');
  const dirs = readdirSync(commandsDir);

  for (const dir of dirs) {
    const files = readdirSync(join(commandsDir, dir));

    for (const file of files) {
      const { default: command } = await import(`../commands/${dir}/${file}`);

      if ('data' in command && 'execute' in command) {
        client.commands.set(command.data.name, command);
        console.log(`  🛎️  Loaded ${file.split('.')[0]} command`);
      } else {
        console.log(
          `  ❌  Could not load ${file.split('.')[0]} command. "data" or "execute" property is missing.`
        );
      }
    }
  }
}
