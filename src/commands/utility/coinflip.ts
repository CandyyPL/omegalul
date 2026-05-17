import { SlashCommandBuilder, ChatInputCommandInteraction } from 'discord.js';
import type { Command } from '@/types/discord.js';

type FlipResult = 'Heads' | 'Tails';

export default {
  data: new SlashCommandBuilder()
    .setName('coinflip')
    .setDescription('Flips a coin.'),

  async execute(interaction: ChatInputCommandInteraction) {
    const random = Math.random();

    let result: FlipResult;

    if (random > 0.5) {
      result = 'Heads';
    } else {
      result = 'Tails';
    }

    await interaction.reply(result);
  },
} satisfies Command;
