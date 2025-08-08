const translate = require("@iamtraction/google-translate");
require("dotenv").config();
const {
  Client,
  IntentsBitField,
  REST,
  Routes,
  applicationGuildCommands,
  SlashCommandBuilder,
} = require("discord.js");
const translateCommand = require("./translateCommand");
const TOKEN = process.env.DISCORD_BOT_TOKEN;
const BOT_ID = process.env.BOT_ID;
const GUILD_ID = process.env.GUILD_ID_NTG;
const CLIENT_ID = process.env.CLIENT_ID;
// ASIAN, NTG, PRIVATE

const client = new Client({
  intents: [
    IntentsBitField.Flags.Guilds,
    IntentsBitField.Flags.GuildMembers,
    IntentsBitField.Flags.GuildMessages,
    IntentsBitField.Flags.MessageContent,
  ],
});

// Initialize REST client with the bot token
const rest = new REST({ version: "9" }).setToken(TOKEN);

// Function to register slash commands
const slashRegister = async () => {
  try {
    await rest.put(Routes.applicationGuildCommands(BOT_ID, GUILD_ID), {
      body: [
        {
          name: "translate",
          description: "Translate a message",
          options: [
            {
              type: 3, // Type 3 is for string options
              name: "text",
              description: "The text you want to translate",
              required: true, // Set to true if the option is required
            },
          ],
        },
      ],
    });
    await rest.put(Routes.applicationGuildCommands(BOT_ID, GUILD_ID), {
      body: [
        {
          name: "chinese",
          description: "Translate a message to Chinese",
          options: [
            {
              type: 3, // Type 3 is for string options
              name: "text",
              description: "The text you want to translate",
              required: true, // Set to true if the option is required
            },
          ],
        },
      ],
    });
    console.log("Successfully registered application commands.");
  } catch (error) {
    console.error("Error registering commands:", error);
  }
};

// Event listener for when the bot is ready
client.on("ready", async () => {
  console.log("Reporting for booty!");
  await slashRegister(); // Actually registers the slash command
});

client.on("interactionCreate", async (interaction) => {
  if (interaction.isCommand()) {
    if (interaction.commandName === "translate") {
      const userMessage = interaction.options.getString("text");
      await translate(userMessage, { to: "en" })
        .then((res) => {
          console.log(userMessage);
          interaction.reply({ content: res.text });
        })
        .catch((err) => {
          console.error(err);
        });
    }
    if (interaction.commandName === "chinese") {
      const userMessage = interaction.options.getString("text");
      await translate(userMessage, { to: "zh-tw" })
        .then((res) => {
          console.log(userMessage);
          interaction.reply({ content: res.text });
        })
        .catch((err) => {
          console.error(err);
        });
    }
  }
});

client.login(TOKEN);
