# Settle demo

A clickable demo of Settle, a companion app for nervous dental patients, plus the practice dashboard.
Plain HTML, CSS and JavaScript with no build step and nothing loaded from the internet.

- `index.html`: the patient app (Home, Prepare, Calm, Brushing coach, Profile, Request a time)
- `dashboard.html`: the practice dashboard, for a laptop

## Run it on this computer

```bash
python3 -m http.server 8080 --directory settle-demo
```

Open http://localhost:8080. On a laptop the app shows inside a phone-sized frame.

## Show it on a phone on the same Wi-Fi

```bash
python3 -m http.server 8080 --bind 0.0.0.0 --directory settle-demo
```

On the phone, open `http://<this computer's Wi-Fi address>:8080` (find it with `ipconfig getifaddr en0`),
then add it to the home screen:

- iPhone, Safari: Share, then Add to Home Screen.
- Android, Chrome: the ⋮ menu, then Add to Home screen.

It then opens full screen from its own icon. The computer has to stay on and running the command above.

## Put it online

Upload the whole `settle-demo` folder to any static host, such as GitHub Pages, Netlify or Cloudflare Pages.
Over https it also works offline once it has been opened.

## Demo tips

- Profile has "Reset the demo" to start fresh, and a link to the practice dashboard.
- The brushing coach buzzes at each new area on Android phones; iPhones do not allow web apps to vibrate.

Credits and licences: see `LICENSES.md`.
