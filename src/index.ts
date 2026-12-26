import { App } from "@slack/bolt"
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});
(async () => {
    app.event('member_joined_channel', async ({event,say}) => {
        if(event.channel === process.env.CHANNEL_ID){
            await say(`>Beep Boop< <@${event.user}> joined the toasters :3 `)
        }
    });
    app.message(/^(boop).*/, async ({context,say})=>{
        await say(`nya~`)
    });
    await app.start(process.env.PORT || 3000);
    app.logger.info('Toaster is toasting');
})();