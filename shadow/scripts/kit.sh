#!/bin/sh
set -eu
cd "$(dirname "$0")/../dist"
zip -q assets/est-shadow-kit.zip assets/*.svg assets/meals.webp assets/mood.webp fonts/* css/main.css
