import { SlashCommandBuilder, ChatInputCommandInteraction } from 'discord.js';
import type { Command } from '@/types/discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Replies with Pong'),

  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply('Pong!');
  },
} satisfies Command;
