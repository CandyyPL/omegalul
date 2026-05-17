import {
  ChannelType,
  SlashCommandBuilder,
  ChatInputCommandInteraction,
} from 'discord.js';
import type { Command } from '@/types/discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('channel')
    .setDescription('Set of channel related commands')
    .addSubcommand((sub) =>
      sub
        .setName('create')
        .setDescription('Create a new channel')
        .addStringOption((o) =>
          o
            .setName('channel_name')
            .setDescription('Name for the new channel')
            .setRequired(true)
        )
        .addStringOption((o) =>
          o
            .setName('channel_type')
            .setDescription('Type of the new channel')
            .addChoices(
              { name: 'Text', value: 'text' },
              { name: 'Voice', value: 'voice' }
            )
        )
    ),

  async execute(interaction: ChatInputCommandInteraction) {
    const sub = interaction.options.getSubcommand();

    if (sub === 'create') {
      const name =
        interaction.options.getString('channel_name') ?? 'New Channel';

      const type = interaction.options.getString('channel_type') ?? 'text';

      await interaction.guild?.channels.create({
        name,
        type: type === 'text' ? ChannelType.GuildText : ChannelType.GuildVoice,
        topic: 'This is an example topic of the channel',
      });

      await interaction.reply('Created new channel!');
    }
  },
} satisfies Command;
