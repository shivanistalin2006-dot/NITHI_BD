import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const VIRTUAL_MEDIA_ID = 'virtual:media-manifest';
const RESOLVED_VIRTUAL_MEDIA_ID = `\0${VIRTUAL_MEDIA_ID}`;

function findMatchingAsset(dirPath, candidates) {
  for (const name of candidates) {
    if (fs.existsSync(path.join(dirPath, name))) {
      return name;
    }
  }
  return null;
}

function mediaManifestPlugin() {
  const videosDir = path.resolve(process.cwd(), 'public/assets/videos');
  const musicDir = path.resolve(process.cwd(), 'public/assets/music');

  return {
    name: 'darling-media-manifest',
    resolveId(id) {
      if (id === VIRTUAL_MEDIA_ID) {
        return RESOLVED_VIRTUAL_MEDIA_ID;
      }
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_MEDIA_ID) {
        const videoFilename = findMatchingAsset(videosDir, [
          'darling-video.mp4',
          'darling-video.mp4.mp4',
        ]);
        const musicFilename = findMatchingAsset(musicDir, [
          'birthday-music.mp3',
          'birthday-music.mp3.mp3',
        ]);
        return [
          `export const videoFilename = ${JSON.stringify(videoFilename)};`,
          `export const musicFilename = ${JSON.stringify(musicFilename)};`,
          `export const hasDarlingVideo = ${JSON.stringify(Boolean(videoFilename))};`,
          `export const hasBirthdayMusic = ${JSON.stringify(Boolean(musicFilename))};`,
        ].join('\n');
      }
    },
    configureServer(server) {
      [videosDir, musicDir].forEach((dir) => {
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }
        server.watcher.add(dir);
      });

      const handleMediaChange = (filePath) => {
        const normalized = path.normalize(filePath);
        if (
          normalized.startsWith(path.normalize(videosDir)) ||
          normalized.startsWith(path.normalize(musicDir))
        ) {
          const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_MEDIA_ID);
          if (mod) {
            server.moduleGraph.invalidateModule(mod);
          }
          server.ws.send({ type: 'full-reload' });
        }
      };

      server.watcher.on('add', handleMediaChange);
      server.watcher.on('unlink', handleMediaChange);
      server.watcher.on('change', handleMediaChange);
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), mediaManifestPlugin()],
});
