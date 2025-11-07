import fs from 'fs';
import { Config } from '../model/config.js';

export const LoadConfigFromFile = (): Config => {
    const configString = fs.readFileSync('./config.json', 'utf8');
    let config = JSON.parse(configString);
    return config;
};