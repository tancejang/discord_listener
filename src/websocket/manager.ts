import { EventEmitter } from 'stream';
import Websocket from 'ws';
import { WebsocketMessage } from '../model/ws.js';
import { Config } from '../model/config.js';
import MessageHandler from './handler.js';

/*
 * Websocket manager class for handling connection to discord gateway
 * @class
 */
class WebsocketManager {

    constructor(private readonly ws: Websocket, private readonly config: Config, private readonly handler: MessageHandler, private readonly eventEmitter: EventEmitter) {

    }

    /*
     * Connect to discord gateway
     *
     * @returns {void}
     */
    public connect(): void {
        this.ws.on('open', () => {
            this.initialize();
        });

        this.ws.on('message', data => {
            const message = JSON.parse(data.toString()) as WebsocketMessage;
            this.handler.handle(message);

            if (message.t) {
                this.eventEmitter.emit(message.t, message);
            }
        });

        this.ws.on('close', () => {
            console.error('Websocket closed');

            // Reconnect after 5 seconds
            setTimeout(() => {
                this.connect();
            }, 5000);
        });

        this.ws.on('error', error => {
            console.error('Websocket error:' + error);

            setTimeout(() => {
                this.connect();
            });
        });
    }

    /*
     * Send data to discord gateway
     *
     * @param {object} data - Data to send
     * @returns {void}
     */
    private send = (data: object): void => {
        if (this.ws!.readyState !== Websocket.OPEN) return;
        this.ws!.send(JSON.stringify(data));
    };

    /*
     * Initialize connection to discord gateway
     *
     * TODO: Add more customizable options for identify message, instead of hardcoding it
     *
     * @returns {void}
     */
    private initialize(): void {
        const identifyMessage = {
            op: 2,
            d: {
                token: this.config.user_token,
                capabilities: 1734653,
                properties: {
                    os: "Windows",
                    browser: "Chrome",
                    device: "",
                    system_locale: "en-US",
                    browser_user_agent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36",
                    browser_version: "141.0.0.0",
                    os_version: "10",
                    referrer: "https://www.google.com/",
                    referring_domain: "www.google.com",
                    search_engine: "google",
                    referrer_current: "",
                    referring_domain_current: "",
                    release_channel: "stable",
                    client_build_number: 465214,
                    client_event_source: null,
                    has_client_mods: false,
                    client_launch_id: "55447d80-6827-409d-a507-61f54b9e4f71",
                    launch_signature: "ef070ac0-20ed-4459-9f06-c8b060a310e0",
                    client_app_state: "focused",
                    is_fast_connect: false,
                    gateway_connect_reasons: "AppSkeleton"
                },
                presence: {
                    status: this.config.user_status,
                    since: 0,
                    activities: [],
                    afk: false,
                },
                compress: false,
                client_state: {
                    guild_versions: {}
                },
            },
        };

        this.send(identifyMessage);
        setInterval(() => this.heartbeat(), 3000);
    }

    /*
     * Send heartbeat message to discord gateway
     *
     * @returns {void}
     */
    private heartbeat(): void {
        const heartbeatMessage = {
            op: 1,
            d: Date.now(),
        };
        this.send(heartbeatMessage);
    }
}

export default WebsocketManager;