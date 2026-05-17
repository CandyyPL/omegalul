import { ChatInputCommandInteraction } from 'discord.js';

export default {
  name: 'interactionCreate',
  async execute(interaction: ChatInputCommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const command = interaction.client.commands.get(interaction.commandName);

    if (!command) {
      console.log(`❌  Could not find command for ${interaction}`);
      return;
    }

    try {
      await command.execute(interaction);
    } catch (error) {
      console.error(error);
      await interaction.reply({
        content: '❌  Something went wrong.',
        flags: 'Ephemeral',
      });
    }
  },
};
