import {
  SlashCommandBuilder,
  ChatInputCommandInteraction,
  ModalBuilder,
} from 'discord.js';
import type { Command } from '@/types/discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('event')
    .setDescription('Schedule an event'),

  async execute(interaction: ChatInputCommandInteraction) {
    const modal = new ModalBuilder().setTitle('Schedule an event');

    await interaction.showModal(modal);
  },
} satisfies Command;
