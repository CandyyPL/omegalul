import { SlashCommandBuilder, ChatInputCommandInteraction } from 'discord.js';
import type { Command } from '@/types/discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('echo')
    .setDescription('Repeats the message')
    .addStringOption((option) =>
      option
        .setName('message')
        .setDescription('Message to repeat')
        .setRequired(true)
        .setMaxLength(200)
    ),

  async execute(interaction: ChatInputCommandInteraction) {
    const message = interaction.options.getString('message', true);
    await interaction.reply(message);
  },
} satisfies Command;
