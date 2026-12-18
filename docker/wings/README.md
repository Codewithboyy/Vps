# Pterodactyl Wings setup

Wings listens on:

- TCP `8080`: Wings API
- TCP `2022`: SFTP

Open these ports in the firewall/security group.

1. In the Pterodactyl Panel, open **Admin → Locations → Create Location**.
2. Open **Admin → Nodes → Create Node**.
3. Set the node FQDN to the VPS public IP or domain.
4. Set the daemon port to `8080`.
5. Set the SFTP port to `2022`.
6. Configure the node allocation range, for example `25565-25665`.
7. Open the node's **Configuration** tab and copy the generated `config.yml`.
8. Save it here as `/workspaces/Vps/docker/wings/config.yml`.
9. Start Wings:

```bash
cd /workspaces/Vps
docker compose up -d wings
docker compose logs -f wings
```

The Panel and Wings must use a reachable address. Do not use `localhost` for the node FQDN.
