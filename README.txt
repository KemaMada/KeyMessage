=== KeyMessage Releases ===

To add a new APK release:

1. Copy your .apk file to: /var/www/KeyMessage/releases/
2. Edit the manifest: /var/www/KeyMessage/releases/manifest.json
   Example format:
   {
     "releases": [
       {
         "version": "v1.0.0",
         "date": "2026-07-21",
         "notes": "Initial release with P2P encrypted messaging",
         "file": "KeyMessage-v1.0.0.apk"
       }
     ]
   }

The page is served at: http://<VPS_IP>:8082
