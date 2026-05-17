const {
    SlashCommandBuilder,
    EmbedBuilder
} = require("discord.js");

const askAI = require("../utils/ai");

module.exports = {

    data: new SlashCommandBuilder()
        .setName("ai")
        .setDescription("AIに質問")
        .addStringOption(option =>
            option
                .setName("message")
                .setDescription("内容")
                .setRequired(true)
        ),

    async execute(interaction) {

        await interaction.deferReply();

        const prompt =
            interaction.options.getString("message");

        const response = await askAI(prompt);

        const embed = new EmbedBuilder()
            .setTitle("AI Response")
            .setDescription(response)
            .setFooter({
                text: "AI Discord Bot"
            });

        await interaction.editReply({
            embeds: [embed]
        });
    }
};