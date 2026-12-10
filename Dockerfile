# BMBD — image Docker explicite.
# Remplace le plan nixpacks : son ENTRYPOINT bash -l + détection SPA (Caddyfile)
# faisait redémarrer le conteneur en boucle sans logs (3 déploiements échoués,
# healthcheck /healthz jamais atteint, restart_count 10+, 2026-12-10).
# Même procédure que PPPMTL par ailleurs : bun install, bun run build,
# serveur node .output/server/index.mjs sur le port 3000.
FROM node:22-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production NITRO_PRESET=node-server
RUN npm install -g bun
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build
EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
