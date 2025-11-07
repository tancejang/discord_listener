import fs from 'fs';
import { Config } from '../model/config.js';

export const LoadConfigFromFile = (path: string): Config => {
    const configString = fs.readFileSync(path, 'utf8');
    let config = JSON.parse(configString);
    return config;
};