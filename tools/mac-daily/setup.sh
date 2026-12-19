#!/bin/zsh
# Sets up the daily Sutras edition on this Mac with the Antigravity CLI (agy). Run once:
#   curl -fsSL https://raw.githubusercontent.com/Shubhamm73/sutras/main/tools/mac-daily/setup.sh | zsh
# What it makes, all in your own user account (no admin rights, nothing outside ~/Sutras-daily and ~/Library/LaunchAgents):
# - ~/Sutras-daily/run.sh: if today's edition (India date) is not live yet, it clones the repo into a fresh folder and
#   runs: agy -p "<the git line from DAILY-EDITION.md START HERE>". Log: ~/Sutras-daily/logs/DATE.log
# - a launchd job, com.sutras.daily, that starts run.sh at 6:30 AM every day, again whenever you log in, and once on
#   wake if the Mac slept through 6:30 (launchd's own catch-up). run.sh does nothing once today is live, before
#   6 AM India time, or while a run is already going.
# Undo: launchctl bootout gui/$(id -u)/com.sutras.daily; rm ~/Library/LaunchAgents/com.sutras.daily.plist; rm -r ~/Sutras-daily
set -e
AGY=$(command -v agy || true)
if [ -z "$AGY" ]; then
  echo "The Antigravity CLI (agy) is not installed. Install it from the Antigravity Quickstart (CLI setup), run 'agy login' once, then run this again."
  exit 1
fi
agy login --status >/dev/null 2>&1 || echo "Note: run 'agy login' once in Terminal; the 6:30 AM run cannot sign in by itself."
D=~/Sutras-daily; mkdir -p $D/logs
cat > $D/run.sh <<RUN
#!/bin/zsh
export PATH="$(dirname $AGY):/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
DAY=\$(TZ=Asia/Kolkata date +%F); H=\$(TZ=Asia/Kolkata date +%H)
LOG=$D/logs/\$DAY.log
[ "\$H" -lt 6 ] && exit 0
LIVE=\$(curl -fsSL "https://raw.githubusercontent.com/Shubhamm73/sutras/main/data/latest.json?t=\$(date +%s)" | python3 -c "import json,sys;print(json.load(sys.stdin).get('date',''))" 2>/dev/null)
[ "\$LIVE" = "\$DAY" ] && exit 0
LOCK=$D/.running-\$DAY
if [ -e "\$LOCK" ] && [ \$(( \$(date +%s) - \$(stat -f %m "\$LOCK") )) -lt 10800 ]; then exit 0; fi
touch "\$LOCK"
W=$D/work/\$DAY-\$(date +%H%M); mkdir -p "\$W"; cd "\$W"
echo "\$(date): starting the edition for \$DAY" >> "\$LOG"
agy -p "Make today's edition of the Sutras app (scheduled run): clone https://github.com/Shubhamm73/sutras and follow DAILY-EDITION.md at the repo root exactly, from start to finish." --dangerously-skip-permissions --print-timeout 3h >> "\$LOG" 2>&1
echo "\$(date): agy finished with code \$?" >> "\$LOG"
rm -f "\$LOCK"
find $D/work -mindepth 1 -maxdepth 1 -mtime +3 -exec rm -rf {} +
RUN
chmod +x $D/run.sh
P=~/Library/LaunchAgents/com.sutras.daily.plist; mkdir -p ~/Library/LaunchAgents
cat > $P <<PL
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>com.sutras.daily</string>
  <key>ProgramArguments</key><array><string>/bin/zsh</string><string>$D/run.sh</string></array>
  <key>StartCalendarInterval</key><dict><key>Hour</key><integer>6</integer><key>Minute</key><integer>30</integer></dict>
  <key>RunAtLoad</key><true/>
  <key>StandardOutPath</key><string>$D/logs/launchd.log</string>
  <key>StandardErrorPath</key><string>$D/logs/launchd.log</string>
</dict></plist>
PL
launchctl bootout gui/$(id -u)/com.sutras.daily 2>/dev/null || true
launchctl bootstrap gui/$(id -u) $P
echo "Done. Sutras will be made at 6:30 AM each day (India time on this Mac's clock), or when you next open the Mac."
echo "Logs: $D/logs. Optional, so the Mac wakes by itself when plugged in: sudo pmset repeat wakeorpoweron MTWRFSU 06:20:00"
