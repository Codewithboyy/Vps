FROM ubuntu:24.04

ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update && apt-get install -y --no-install-recommends \
    openssh-server \
    sudo \
    curl \
    wget \
    git \
    vim \
    nano \
    htop \
    net-tools \
    iproute2 \
    dnsutils \
    ca-certificates \
    iputils-ping \
    unzip \
    docker.io \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/* \
    && mkdir -p /run/sshd /root/.ssh

COPY docker/entrypoint.sh /usr/local/bin/vps-entrypoint
RUN chmod 0755 /usr/local/bin/vps-entrypoint

EXPOSE 22

ENTRYPOINT ["/usr/local/bin/vps-entrypoint"]
CMD ["/usr/sbin/sshd", "-D", "-e"]
