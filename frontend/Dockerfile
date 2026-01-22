FROM node:20-alpine

WORKDIR /app

# Expose Vite port
EXPOSE 5173

# Keep container alive even if React is not installed yet
CMD ["sh", "-c", "while true; do sleep 3600; done"]
