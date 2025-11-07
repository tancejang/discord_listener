import { LoadConfigFromFile } from "./config/config.js";
import WebsocketManager from "./websocket/manager.js";
import MessageHandler from "./websocket/handler.js";
import {EventEmitter} from "events";
import {WebSocket} from "ws";
import { MessageListener } from "./listener/message.js";
import { GeminiAi } from "./gemini/gemini.js";
import { NatsClient } from "./nats/client.js";
import { config as dotenv } from "dotenv";


async function main() {
    const config_path = process.env.CONFIG_PATH ?? "./config.json";
    const config = LoadConfigFromFile(config_path);

    const eventEmitter = new EventEmitter();
    const wsConn = new WebSocket(config.gateway);
    const messageHandler = new MessageHandler(eventEmitter);
    const gemini = new GeminiAi(config);
    const natsClient = new NatsClient(config);
    await natsClient.connect();
    const ws = new WebsocketManager(wsConn, config, messageHandler, eventEmitter);

    ws.connect();

    const listener = new MessageListener(eventEmitter, config, gemini, natsClient);
    listener.startListening();
}


main().then(() => {
    console.log("Finished processing");
})