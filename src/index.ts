import { App } from "@slack/bolt";
import { config } from "dotenv";

config()

function requireEnv(name: "SLACK_BOT_TOKEN" | "SLACK_SIGNING_SECRET" | "CHANNEL_ID"): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

const token = requireEnv("SLACK_BOT_TOKEN");
const signingSecret = requireEnv("SLACK_SIGNING_SECRET");
const targetChannelId = requireEnv("CHANNEL_ID");

const app = new App({
  token,
  signingSecret,
});


(async () => {
  app.event('member_joined_channel', async ({ event, say }) => {
    if (event.channel === targetChannelId) {
      await say(`Hi <@${event.user}>, have a nice time and try out my commands`)
    }
  })

  app.command('/kitty', async ({ command, ack, respond }) => {
    // Acknowledge command request
    await ack();

    await respond({
      "blocks": [
        {
          "type": "image",
          "image_url": `https://cataas.com/cat?t=${Date.now()}`,
          "alt_text": "cute cat"
        }
      ]
    });
  });

  app.command('/roll', async ({ command, ack, respond }) => {
    // Acknowledge command request
    await ack();

    await respond(`You rolled a ${Math.floor(Math.random() * 6) + 1}`);
  });


  app.message('meow', async ({ message, say }) => {
    // Handle only newly posted messages here
    if (
      message.channel === targetChannelId
    ) {
      await say("meow");
    }
  });

  await app.start(process.env.PORT || 3000)

  app.logger.info("Bot online")
})();
