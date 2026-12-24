# Optional container image for Node.js application hosting.
FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY client/package.json client/package.json
RUN npm --prefix client install --no-audit --no-fund
COPY client/ client/
RUN npm --prefix client run build

FROM node:22-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=5000 SERVE_WEB=1
COPY server/package.json server/package.json
RUN npm --prefix server install --omit=dev --no-audit --no-fund
COPY --chown=node:node server/ server/
COPY --from=build --chown=node:node /app/client/dist/ client/dist/
USER node
EXPOSE 5000
CMD ["node","server/server.js"]
