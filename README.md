# Super Slack Bot

My first slack bot, made during the Advent YSWS

## Try It Out

You can find it in the [super-bot](https://hackclub.enterprise.slack.com/archives/C0CU0NTT814) channel in the Hack Club slack. 

## Features

- /kitty - shows a random picture of a cat from cataas
- /roll - rolls a six-sided dice and shows the result
- type `meow` and it `meow`s back

## Run It

You need to have npm and node.js installed.
Clone the repo and enter it.
First you need to create a .env file with the keys to your bot

```env
SLACK_BOT_TOKEN=<bot's token>
SLACK_SIGNING_SECRET=<bot's signing secret>
CHANNEL_ID=<id of the channel in which the bot should work>
```

After that run these commands:

```sh
npm install
npm run build
npm start
```
