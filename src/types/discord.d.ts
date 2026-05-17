import {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  type Collection,
} from 'discord.js';

export type Command = {
  data: SlashCommandBuilder | SlashCommandOptionsOnlyBuilder;
  execute(interaction: ChatInputCommandInteraction): Promise<void>;
};

declare module 'discord.js' {
  interface Client {
    commands: Collection<string, Command>;
  }
}
