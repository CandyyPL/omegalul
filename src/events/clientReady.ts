import { type Client, ActivityType } from 'discord.js';

export default {
  name: 'clientReady',
  once: true,
  execute(client: Client) {
    client.user?.setPresence({
      status: 'online',
      activities: [
        {
          name: 'PHP Roast',
          type: ActivityType.Listening,
        },
      ],
    });

    console.log(`🔑 Logged in as ${client.user?.tag}`);
  },
};
