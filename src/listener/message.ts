import {EventEmitter} from "events";
import { MessageCreate } from "../model/ws.js";
import { Config } from "../model/config.js";
import { GeminiAi } from "src/gemini/gemini.js";
import { NatsClient } from "src/nats/client.js";
import { ClassificationResult, Signal } from "src/model/signal.js";

export class MessageListener {
    private readonly source: string;
    private readonly subject: string;
    constructor(private readonly eventEmitter: EventEmitter, private readonly config: Config, private readonly gemini: GeminiAi, private readonly natsClient: NatsClient) {
        this.source = process.env.SOURCE ?? 'unknown';
        this.subject = process.env.SUBJECT ?? 'signal.default';
    }

    startListening(): void {
        this.eventEmitter.on('message', async (message: MessageCreate) => {
            if (this.config.guild_id !== message.d.guild_id || !this.config.channel_ids.includes(message.d.channel_id)) {
                return;
            }

            const response = await this.gemini.sendMessage(message.d.content);

            const data: ClassificationResult = JSON.parse(response);

            if (data.type.toLowerCase() === "signal") {
                const finalData: Signal = {
                    ...data,
                    originalMessage: message.d.content,
                    source: this.source,
                };
                this.natsClient.publish(this.subject, JSON.stringify(finalData));
            }
        });
    };
}