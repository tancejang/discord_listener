import {EventEmitter} from "events";
import { MessageCreate } from "../model/ws.js";
import { Config } from "../model/config.js";
import { GeminiAi } from "src/gemini/gemini.js";
import { NatsClient } from "src/nats/client.js";
import { Signal } from "src/model/signal.js";

const SUBJECT = "signal.binance";

export class MessageListener {
    constructor(private readonly eventEmitter: EventEmitter, private readonly config: Config, private readonly gemini: GeminiAi, private readonly natsClient: NatsClient) {}

    startListening(): void {
        this.eventEmitter.on('message', async (message: MessageCreate) => {
            if (this.config.guild_id !== message.d.guild_id || !this.config.channel_ids.includes(message.d.channel_id)) {
                return;
            }

            const response = await this.gemini.sendMessage(message.d.content);

            const data: Signal = JSON.parse(response);

            if (data.type.toLowerCase() === "signal") {
                this.natsClient.publish(SUBJECT, response);
            }
        });
    };
}