import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const VIRTUAL_MEDIA_ID = 'virtual:media-manifest';
const RESOLVED_VIRTUAL_MEDIA_ID = `\0${VIRTUAL_MEDIA_ID}`;

const VIDEO_EXTS = new Set(['.mp4', '.webm', '.mov', '.m4v', '.ogg']);
const AUDIO_EXTS = new Set(['.mp3', '.wav', '.m4a', '.ogg', '.aac']);

function findMediaAsset(dirPath, preferredNames, allowedExts) {
  if (!fs.existsSync(dirPath)) {
    return null;
  }

  for (const name of preferredNames) {
    if (fs.existsSync(path.join(dirPath, name))) {
      return name;
    }
  }

  const entries = fs
    .readdirSync(dirPath, { withFileTypes: true })
    .filter((entry) => {
      if (!entry.isFile()) return false;
      return allowedExts.has(path.extname(entry.name).toLowerCase());
    })
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

  return entries[0] || null;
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
        const videoFilename = findMediaAsset(
          videosDir,
          ['darling-video.mp4', 'darling-video.mp4.mp4'],
          VIDEO_EXTS
        );
        const musicFilename = findMediaAsset(
          musicDir,
          ['birthday-music.mp3', 'birthday-music.mp3.mp3'],
          AUDIO_EXTS
        );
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

      // Prevent Windows EBUSY file-lock errors from crashing the dev server during copies
      server.watcher.on('error', () => {});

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
  server: {
    watch: {
      awaitWriteFinish: {
        stabilityThreshold: 400,
        pollInterval: 100,
      },
    },
  },
  plugins: [react(), mediaManifestPlugin()],
});
