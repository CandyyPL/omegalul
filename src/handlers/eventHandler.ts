import { Client } from 'discord.js';
import { readdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

export async function loadEvents(client: Client) {
  console.log('Loading events..');

  const files = readdirSync(join(__dirname, '../events'));

  for (const file of files) {
    const { default: event } = await import(`../events/${file}`);

    if (event.once) {
      client.once(event.name, (...args) => event.execute(...args));
    } else {
      client.on(event.name, (...args) => event.execute(...args));
    }

    console.log(`  💥  Loaded ${file.split('.')[0]} event`);
  }
}
