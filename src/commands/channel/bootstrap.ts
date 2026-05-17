import {
  SlashCommandBuilder,
  ChatInputCommandInteraction,
  ChannelType,
} from 'discord.js';
import type { Command } from '@/types/discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('bootstrap')
    .setDescription('Creates some channels with categories'),

  async execute(interaction: ChatInputCommandInteraction) {
    const category = await interaction.guild?.channels.create({
      name: 'Main',
      type: ChannelType.GuildCategory,
    });

    await interaction.guild?.channels.create({
      name: 'General 1',
      type: ChannelType.GuildText,
      parent: category?.id,
    });

    await interaction.reply('Channels created!');
  },
} satisfies Command;
