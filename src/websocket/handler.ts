import { WebsocketMessage } from "../model/ws.js";
import {EventEmitter} from "events";

/*
 * Message handler for websocket messages
 *
 * @param {WebsocketMessage} message - Websocket message
 * @returns {Promise<void>}
 */
class MessageHandler {
    constructor(private readonly eventEmitter: EventEmitter) {}

    public async handle(message: WebsocketMessage): Promise<void> {
        switch (message.t) {
            case 'READY':
                console.log('Ready');
                break;
            case 'MESSAGE_CREATE':
                this.eventEmitter.emit('message', message);
                break;
        }
    }
}

export default MessageHandler;