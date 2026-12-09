#!/bin/sh
set -eu

if [ -z "${ROOT_PASSWORD:-}" ]; then
    echo "ROOT_PASSWORD is required" >&2
    exit 1
fi

printf 'root:%s\n' "$ROOT_PASSWORD" | chpasswd
sed -i 's/^#*PermitRootLogin.*/PermitRootLogin yes/' /etc/ssh/sshd_config
sed -i 's/^#*PasswordAuthentication.*/PasswordAuthentication yes/' /etc/ssh/sshd_config
sed -i 's/^#*PubkeyAuthentication.*/PubkeyAuthentication yes/' /etc/ssh/sshd_config

mkdir -p /run/sshd
exec "$@"
