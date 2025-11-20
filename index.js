const { Client, GatewayIntentBits } = require("discord.js");
const { joinVoiceChannel } = require("@discordjs/voice");

// التوكن حطّه هنا
const TOKEN = "MTQ0MTE3ODY0NzcyMDQ5MzE0MQ.GTsymq.rwdznIH9jffZGiiGUWKUnUEPvu6EVezg7xS19I";

// الروم الصوتي هنا ضع ID له
const VOICE_CHANNEL_ID = "964327096933560360";

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildVoiceStates
    ],
});

client.on("ready", () => {
    console.log(`تم تسجيل الدخول باسم: ${client.user.tag}`);

    const channel = client.channels.cache.get(VOICE_CHANNEL_ID);
    if (!channel) {
        console.log("❌ تأكد من الـ ID، ما لقيت الروم الصوتي");
        return;
    }

    joinVoiceChannel({
        channelId: channel.id,
        guildId: channel.guild.id,
        adapterCreator: channel.guild.voiceAdapterCreator
    });

    console.log("✅ دخلت الروم الصوتي بنجاح!");
});

client.login(TOKEN);