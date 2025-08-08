const translate = require('@iamtraction/google-translate');
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('translate')
        .setDescription('Translator')
        .addStringOption(option => 
            option.setName('message')
                .setDescription('What do you want to translate?')
                .setRequired(true))
        .addStringOption(option => 
            option.setName('language')
                .setDescription('The language you want to translate to')
                .addChoices(
                    { name: 'English', value: 'en' }
                )
                .setRequired(true)),
    
    async execute(interaction) {
        await interaction.deferReply();
        const {options} = interaction
        const text = interaction.options.getString('message'); // Get the message to translate
        const lan = interaction.options.getString('language'); // Get the target language

        await interaction.reply({content: "translating", ephemeral: true});

        const applied = await translate(text, {to: `${lan}`});

        // Create the embed after successful translation
        const embed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('Translated')
            .addFields(
                { name: 'Translated Text', value: applied.text, inline: false }
            );

        // Send the embed reply
        await interaction.editReply({ content: '', embeds: [embed], ephemeral: true });
    }
};

