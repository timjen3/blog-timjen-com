---
title: Kali Docker Setup
description: Simple setup for Kali Linux in Docker.
---

This blog post might be out of date so check here for the latest: [wiki](https://wiki.timjen.com/setup/kali-docker/). I will update the wiki as I add new packages to my image, etc.

I've been having some issues running virtual machines on my ARM based system, so I decided to set up Kali Linux in Docker instead.

With this setup there is reduced security versus a full VM, so don't do anything crazy. But for me it has these benefits:

- Gives a repeatable setup
- No junk installed into local envs
- Some added security via capabilities flags, no root.

Take note that I'm a security novice so this is not advice for everyone. From what I understand the gold standard is running a virtual machine. In a future post I'll transition to using a real VM at which time I'll be learning and sharing how a VM protects your host machine and network. For my background this transition will be a good way to learn what features secure a VM and how they work. But for now this is fairly secure, with the container preventing root, and also restricted in certain key capabilities. This will support my goal of not installing any extra software and just using Kali as intended. So for me I think this will be safe enough to play around with it. I also get access to a cloud VM with a bunch of hacking tools for the training program I'm taking, but often I just want to play around in my own env that I own and understand.

---

This setup provides a basic Kali Linux environment in Docker, including the headless CLI toolset and common utilities.

I'm running docker out of a WSL2 Ubuntu installation. First install docker:

```
sudo apt-get update
sudo apt-get install -y ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu \
  $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | \
  sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

Close your current shell and open a new one. Then verify installation:

```
docker run --rm hello-world
```

Next I set up the dockerfile and wire it into bashrc so i can easily jump into a shell.

Create the following at `~/scripts/kali/Dockerfile`:

```Dockerfile:Dockerfile
FROM kalilinux/kali-rolling

ENV DEBIAN_FRONTEND=noninteractive

# Install full headless CLI suite, essential utilities, and libcap2-bin for setcap
RUN apt-get update && apt-get install -y --no-install-recommends \
    kali-linux-headless \
    traceroute \
    iputils-ping \
    dnsutils \
    curl \
    wget \
    git \
    vim \
    tmux \
    python3-pip \
    libcap2-bin \
    && apt-get autoremove -y \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Install other packages
RUN apt-get update && apt-get install sherlock -y --no-install-recommends

# Create a non-root user and workspace directory
RUN useradd -m -s /bin/bash kali \
    && mkdir -p /workspace \
    && chown -R kali:kali /workspace

# Strip setuid/setgid bits across the image to block privilege escalation to root
RUN find / -perm /6000 -type f -exec chmod a-s {} + 2>/dev/null || true

# Grant extra capabilities for specific binaries
# Since we don't allow root this can be done for trusted binaries
RUN setcap cap_net_raw+ep "$(readlink -f "$(which traceroute)")"
RUN if [ -f /usr/lib/nmap/nmap ]; then \
      setcap cap_net_raw,cap_net_admin+ep /usr/lib/nmap/nmap; \
    fi

# Switch away from root
USER kali
WORKDIR /workspace

CMD ["/bin/bash"]
```

Add the following at `~/scripts/kali/docker-compose.yml`:

```yml:docker-compose.yml
services:
  ceh-kali:
    build: .
    container_name: ceh-kali
    image: ceh-kali-cli:latest
    stdin_open: true
    tty: true
    working_dir: /workspace

    # Drop all capabilities first and add back only what raw-packet tools need
    cap_drop:
      - ALL
    cap_add:
      - NET_RAW
      - NET_ADMIN

    # NOTE: security_opt: [no-new-privileges:true] is intentionally omitted
    # so file capabilities (setcap) on traceroute/nmap/etc can take effect.

    # Keep mapped storage isolated to a single host folder
    volumes:
      - ~/ceh-lab:/workspace

    # Resource limits to protect your host system
    deploy:
      resources:
        limits:
          memory: 2G
          cpus: "1.0"

    # Restart only when explicitly launched
    restart: "no"
```

Add an alias to bashrc for launching kali:

```bash
echo 'alias launchkali="docker compose -f ~/scripts/kali/docker-compose.yml up -d --build && docker compose -f ~/scripts/kali/docker-compose.yml exec ceh-kali bash"' >> ~/.bashrc
source ~/.bashrc
```

Now you can jump into a kali shell with this command:

```bash
launchkali
```

First time you launch will take a while since it will have to build the docker image.
If you change the dockerfile try to keep your changes near the end of the file to avoid busting your local cache.
