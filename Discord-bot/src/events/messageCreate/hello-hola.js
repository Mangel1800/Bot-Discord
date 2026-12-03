module.exports = async (client, message) => {
  if (message.author.bot) return;

  if (message.content === 'hello') {
    await message.reply('hello');
  } else if (message.content === 'hola') {
    await message.reply('hola');
  }
};