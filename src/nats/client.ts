import { connect, NatsConnection, Payload } from "@nats-io/transport-node";

export class NatsClient {
    private client: NatsConnection;
    constructor() {
        
    }

    async connect() {
        this.client = await connect({servers: "localhost:4222"});
    }
    

    publish(subject: string, message: string) {
        this.client.publish(subject, message);
    }

}