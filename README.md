# Vps

# Docker Root VPS

This workspace provides an Ubuntu 24.04 container with SSH, root access, common server tools, and access to the host Docker socket.

## Warning

- Use a strong password and keep SSH port exposure private.
- Mounting `/var/run/docker.sock` gives the container control over host Docker. It is effectively root-equivalent on the host.
- The container name is `root-vps` and the SSH port defaults to `2223`.

## Start

1. Create your environment file:

   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and set a strong `ROOT_PASSWORD`.

3. Build and start the container:

   ```bash
   docker compose up -d --build
   ```

4. Connect as root:

   ```bash
   ssh root@localhost -p 2223
   ```

## Docker commands

Because the host Docker socket is mounted, Docker commands inside the container control the host Docker environment:

```bash
docker ps
```

## Persistent data

The container stores `/root` in the `vps-data` Docker volume. Stop and restart with:

```bash
docker compose down
docker compose up -d
```

To remove the container and its persistent root data:

```bash
docker compose down -v
```