import {
  SlashCommandBuilder,
  ChatInputCommandInteraction,
  EmbedBuilder,
} from 'discord.js';
import type { Command } from '@/types/discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('userinfo')
    .setDescription('Gives information about user')
    .addUserOption((option) =>
      option
        .setName('user')
        .setDescription('The user to get info about')
        .setRequired(true)
    ),

  async execute(interaction: ChatInputCommandInteraction) {
    const user = interaction.options.getUser('user') ?? interaction.user;
    const member = await interaction.guild?.members.fetch(user.id);

    const userInfoEmbed = new EmbedBuilder()
      .setColor('Aqua')
      .setTitle(`Information for user ${user.tag}`)
      .addFields(
        {
          name: 'Username',
          value: user?.username ?? 'Unknown',
        },
        {
          name: 'Nickname',
          value: member?.nickname ?? 'Unknown',
        }
      );

    if (user.displayAvatarURL()) {
      userInfoEmbed.setThumbnail(user.displayAvatarURL());
    }

    interaction.reply({ embeds: [userInfoEmbed] });
  },
} satisfies Command;
