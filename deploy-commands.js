require("dotenv").config();

const fs = require("fs");

const {
    REST,
    Routes
} = require("discord.js");

const commands = [];

const commandFiles =
    fs.readdirSync("./commands");

for (const file of commandFiles) {

    const command =
        require(`./commands/${file}`);

    commands.push(command.data.toJSON());
}

const rest = new REST({
    version: "10"
}).setToken(process.env.TOKEN);

(async () => {

    try {

        console.log("登録中");

        await rest.put(
            Routes.applicationGuildCommands(
                process.env.CLIENT_ID,
                process.env.GUILD_ID
            ),
            {
                body: commands
            }
        );

        console.log("完了");

    } catch (error) {
        console.error(error);
    }
})();