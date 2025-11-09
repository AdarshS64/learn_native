// metro.config.js
const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// make sure assets from your local assets/images folder are bundled
config.watchFolders = [path.resolve(__dirname, 'assets')];

module.exports = config;
