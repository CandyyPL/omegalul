import { config } from 'dotenv';
import { loadEvents } from '@/handlers/eventHandler.js';
import { loadCommands } from '@/handlers/commandHandler.js';
import { loadClient } from '@/client.js';

config();

const client = loadClient();
await loadCommands(client);
await loadEvents(client);
console.log('✔️  Commands & events loaded.');

client.login(process.env.TOKEN);
