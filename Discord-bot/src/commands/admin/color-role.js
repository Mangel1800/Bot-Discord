//previously named send-message.js

const {
  Client,
  Interaction,
  ApplicationCommandOptionType,
  PermissionFlagsBits,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require('discord.js');

const roles = [
  {
    id: '1443487232215224340',
    label: 'Red',
  },
  {
    id: '1443487412121632830',
    label: 'Green',
  },
  {
    id: '1443487483256901652',
    label: 'Blue',
  },
];

module.exports = {
  /**
   *
   * @param {Client} client
   * @param {Interaction} interaction
   */
  callback: async (client, interaction) => {
    if (!interaction.inGuild()) {
      await interaction.reply('You can only run this command inside a server.');
      return;
    }

    await interaction.deferReply({ ephemeral: true });

    const targetChannel =
      interaction.options.get('channel')?.channel || interaction.channel;

    const row = new ActionRowBuilder();
    roles.forEach((role) => {
      row.components.push(
        new ButtonBuilder()
          .setCustomId(role.id)
          .setLabel(role.label)
          .setStyle(ButtonStyle.Primary)
      );
    });

    await targetChannel.send({
      content: 'Claim or remove a role below.',
      components: [row],
    });

    await interaction.editReply(
      `Color role message sent in ${targetChannel}.`
    );
  },

  name: 'color-roles-post',
  description: 'Post the color role buttons message in a channel.',
  options: [
    {
      name: 'channel',
      description: 'Channel to post the color role buttons in (defaults to current).',
      type: ApplicationCommandOptionType.Channel,
      required: false,
    },
  ],
  permissionsRequired: [PermissionFlagsBits.Administrator],
  botPermissions: [PermissionFlagsBits.ManageRoles, PermissionFlagsBits.SendMessages],
};