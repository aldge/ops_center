#!/usr/bin/env sh

set -eu

envsubst '${SERVER_URL}' < /etc/nginx/conf.d/my.conf.template > /etc/nginx/conf.d/my.conf

exec nginx -g 'daemon off;'
