#!/usr/bin/env bash
set -euo pipefail

APP=/var/www/nexcode
if [ ! -f "$APP/index.html" ]; then
  echo "NEXCODE build is missing at $APP" >&2
  exit 1
fi

as_root() {
  if [ "$(id -u)" -eq 0 ]; then
    "$@"
  elif command -v sudo >/dev/null 2>&1; then
    sudo "$@"
  else
    return 1
  fi
}

tmp="$(mktemp)"
cat > "$tmp" << 'CADDY'
:80 {
	root * /usr/share/caddy
	file_server
}

premiumx.tech, www.premiumx.tech {
	root * /var/www/nexcode
	encode gzip zstd

	handle /images/* {
		header Cache-Control "public, max-age=31536000, immutable"
		file_server
	}

	handle /assets/* {
		header Cache-Control "public, max-age=31536000, immutable"
		file_server
	}

	handle /logo.svg {
		header Cache-Control "public, max-age=31536000, immutable"
		file_server
	}

	handle {
		header Cache-Control "no-cache"
		try_files {path} /index.html
		file_server
	}
}
CADDY
as_root cp "$tmp" /etc/caddy/Caddyfile
rm -f "$tmp"
as_root systemctl enable caddy
as_root systemctl reload caddy || as_root systemctl restart caddy

if systemctl list-unit-files premiumx.service >/dev/null 2>&1; then
  as_root systemctl disable --now premiumx || true
fi
as_root rm -f /etc/systemd/system/premiumx.service
as_root systemctl daemon-reload
as_root rm -rf /var/www/premiumx

curl -fsS --resolve premiumx.tech:443:127.0.0.1 https://premiumx.tech/ >/dev/null
