import { Client, GatewayIntentBits} from "discord.js";
import dotenv from "dotenv";
import { generateResponse } from "./ai.js";

dotenv.config({quiet: true});

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ],
});

client.once("clientReady", () => {
    console.log(`Logged in as ${client.user.tag}!`);
});

client.on("messageCreate", async(message) => {
    const isBot = message.author.bot;
    if (isBot) return;

    if (message.content === "ping") {
        message.reply("pong");
        return;
    }

    // console.log("Message : ", message);
    // console.log("Message Recieved: ", message.content);
    // console.log("Message Author: ", message.author.tag);
    const aiResponse = await generateResponse(`${message.author.tag}: ${message.content}`);
    message.reply(aiResponse);
});

client.on("error", (error) => {
    console.error("An error occurred:", error);
});

client.login(process.env.DISCORD_BOT_TOKEN);