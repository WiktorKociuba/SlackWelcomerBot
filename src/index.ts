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
            await say(`《 beep boop 》 <@${event.user}> joined the toasters :3 `)
        }
    });
    app.message(/^(boop).*/, async ({context,say})=>{
        await say(`nya~`)
    });
    app.command('/blahaj', async ({command,ack,respond}) => {
        await ack();
        await respond({
            response_type: 'in_channel',
            text: 'Here is a blahaj :3',
            blocks: [
                {
                    type: 'image',
                    title: {
                        type: 'plain_text',
                        text: 'Blahaj',
                    },
                    image_url: 'https://photos.orienteeringvr.cc/api/assets/5f8ebc47-88e7-4145-8117-514e7bc56ea5/original?slug=blahaj',
                    alt_text: 'Blahaj :3',
                },
            ],
        });
    });
    await app.start(process.env.PORT || 3000);
    app.logger.info('Toaster is toasting');
})();