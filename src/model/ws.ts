export interface WebsocketMessage {
    t: string | null;
    s: number | null;
    op: number;
    d: any | null | MessageCreateData | ChannelCreateData;
}

export interface Roles {
    hash: string;
}

export interface Metadata {
    hash: string;
}

export interface Channels {
    hash: string;
}

export interface Hashes {
    version: number;
    roles: Roles;
    metadata: Metadata;
    channels: Channels;
}

export interface Roles2 {
    hash: string;
}

export interface Metadata2 {
    hash: string;
}

export interface Channels2 {
    hash: string;
}

export interface GuildHashes {
    version: number;
    roles: Roles2;
    metadata: Metadata2;
    channels: Channels2;
}

export interface ChannelCreateData {
    version: number;
    type: number;
    topic: any;
    rate_limit_per_user: number;
    position: number;
    permission_overwrites: any[];
    parent_id: any;
    nsfw: boolean;
    name: string;
    last_message_id: any;
    id: string;
    hashes: Hashes;
    guild_id: string;
    guild_hashes: GuildHashes;
    flags: number;
}

export interface ChannelCreate {
    t: string;
    s: number;
    op: number;
    d: ChannelCreateData;
}

export interface Member {
    roles: any[];
    premium_since?: any;
    pending: boolean;
    nick?: any;
    mute: boolean;
    joined_at: Date;
    flags: number;
    deaf: boolean;
    communication_disabled_until?: any;
    avatar?: any;
}

export interface Author {
    username: string;
    public_flags: number;
    id: string;
    display_name?: any;
    discriminator: string;
    avatar_decoration?: any;
    avatar: string;
}

export interface MessageCreateData {
    type: number;
    tts: boolean;
    timestamp: Date;
    referenced_message?: any;
    pinned: boolean;
    nonce: string;
    mentions: any[];
    mention_roles: any[];
    mention_everyone: boolean;
    member: Member;
    id: string;
    flags: number;
    embeds: any[];
    edited_timestamp?: any;
    content: string;
    components: any[];
    channel_id: string;
    author: Author;
    attachments: any[];
    guild_id: string;
}

export interface MessageCreate {
    t: string;
    s: number;
    op: number;
    d: MessageCreateData;
}