# BMBD — image Docker (Coolify, build pack "dockerfile").
#
# Pourquoi ce Dockerfile clone lui-meme le depot :
# l'API Coolify (POST /applications/dockerfile) exige le contenu inline
# du Dockerfile et, dans cette version, une app creee avec un contenu
# inline ne clone JAMAIS le depot (contexte de build = le seul Dockerfile,
# 696 o). Le clone se fait donc ici, dans l'image.
# Le build est invalide a chaque deploiement avec force_rebuild=true
# (ou quand SOURCE_COMMIT change), donc le clone est toujours frais.
#
# Pourquoi pas nixpacks (cause prouvee 2026-12-10) :
# le plan nixpacks genere ENTRYPOINT ["/bin/bash", "-l", "-c"] et Coolify
# passe start_command decoupé : le conteneur n'executait que `node` seul
# (REPL, stdin EOF, sortie immediate, zero log, restart en boucle).
# Une start_command entre guillemets donne l'erreur inverse :
# /bin/bash: line 1: node .output/server/index.mjs: No such file or directory
# (la chaine entiere traitee comme un seul nom de commande).
# Ici le CMD est une liste JSON : Docker execute node directement, sans shell.
FROM node:22-bookworm-slim

RUN apt-get update \
  && apt-get install -y --no-install-recommends git ca-certificates curl \
  && rm -rf /var/lib/apt/lists/*

RUN npm install -g bun

ARG SOURCE_COMMIT
WORKDIR /app
RUN git clone --depth 1 --branch main https://github.com/takatakca/BMBD.CA . \
  && echo "source commit: $SOURCE_COMMIT"

ENV NODE_ENV=production NITRO_PRESET=node-server

RUN bun install --frozen-lockfile

RUN bun run build

EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
