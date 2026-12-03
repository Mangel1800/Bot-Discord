module.exports = {
  name: 'hey',
  description: 'Bot replies with hey!',

  callback: async (client, interaction) => {
    await interaction.reply('hey!');
  },
};