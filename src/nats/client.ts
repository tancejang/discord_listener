import { connect, NatsConnection, Payload } from "@nats-io/transport-node";
import { Config } from "src/model/config.js";

export class NatsClient {
    private client: NatsConnection;
    constructor(private readonly config: Config) {
        
    }

    async connect() {
        this.client = await connect({servers: this.config.nats_host});
    }
    

    publish(subject: string, message: string) {
        this.client.publish(subject, message);
    }

}