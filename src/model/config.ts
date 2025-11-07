export interface Config {
    gateway: string;
    user_token: string;
    user_status: 'online' | 'idle' | 'dnd' | 'invisible';
    guild_id: string;
    channel_ids: string[];
    gemini_api_key: string;
    nats_host: string;
}