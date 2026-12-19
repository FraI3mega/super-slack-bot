import { App } from "@slack/bolt";
import { config } from "dotenv";

config()

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
});

(async () => {
  app.event('member_joined_channel', async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
      await say(`Hi <@${event.user}>, have a nice time`)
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

  await app.start(process.env.PORT || 3000)

  app.logger.info("Bot online")
})();
