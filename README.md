# Beeper – a tiny interval reminder for desk workers

A free, single-file web app that beeps at the interval you choose and tells you what to do next: 10 squats, hang from a pull-up bar, stretch your calves, drink water, whatever you need. Think of it as a Pomodoro timer where every break has a different task.

Open the page, press **Start**, and leave the tab open in the background.

**Live app:** https://owletek.github.io/beeper/

> No sign-up, no server, no tracking. Everything is stored in your own browser.

---

## Features

| | |
|---|---|
| **Your own activities** | Add, rename, enable/disable and delete activities at any time. |
| **Daily targets** | Set how many times per day each activity should be done (e.g. squats 3×, hang 2×, stretch 1×). |
| **Smart picking** | Every enabled activity is offered at least once before any repeats. The remaining counts are then filled in at random (or in list order, your choice). |
| **Audible reminder** | A three-tone beep, a full-screen card with the task, a flashing tab title and an optional system notification. Optionally repeat the beep every 20 s until you confirm. |
| **Confirm or snooze** | An activity counts only after you click **Done**. **In 5 minutes** snoozes it without counting. |
| **Daily reset at 8:00** | The day starts at 8:00 local time, so late-night work still counts toward the previous day. |
| **Reality check** | Enter how many hours you spend in the office and the app tells you whether your plan actually fits. |
| **Statistics** | 14-day completion chart, 7-day average, streak of 100 % days and a per-activity breakdown. |
| **Czech / English** | One-click flag switcher. The default follows your browser language. |
| **Light / dark mode** | Follows your system setting. |

---

## Quick start

1. Open the app (link above).
2. Set the **interval** in minutes (decimals are allowed).
3. Edit the activity list and the **times per day** for each item.
4. Press **Start** and keep the tab open.

When the timer runs out you hear a beep and see the next activity. Do it, then click **Done**.

---

## How it works

### Choosing the next activity

1. Only enabled activities with remaining repetitions for today are candidates.
2. Activities that have not been done yet today come first, so everything happens at least once.
3. After that, the remaining repetitions are drawn at random, weighted by how many are still missing. The same activity is not offered twice in a row when there is a choice.
4. When the daily goal is complete, reminders pause until the next day starts at 8:00. You can tick **Keep beeping after the daily goal is done** to start another round instead.

Choose **In sequence** in the settings if you prefer the list order to randomness.

### The reality check

Completing everything takes at least `total repetitions × interval`. For example, 6 repetitions at a 30-minute interval is 3 hours. Enter your daily office hours and the app shows whether the plan fits, how much time is spare or missing, and the longest interval that would still work.

### Statistics

- The chart shows the share of the daily goal completed for each of the last 14 days.
- The history keeps roughly the last 100 days.
- **Reset statistics** wipes the history and today's counters (with a confirmation step). Your activity list and settings stay.
- **Reset today** clears only today's counters.

---

## Privacy

- The app is one static HTML file. It makes no network requests and uses no analytics, cookies or third-party scripts.
- Settings, activities and statistics are saved in your browser's `localStorage` on your device only.
- Because of that, data does **not** sync between browsers or devices, and clearing your browser data resets the app to its defaults.
- Anyone who opens the page gets their own independent copy with a few example activities.

---

## Tips and limitations

- **Keep the tab open.** The page has to stay loaded to beep. The timer runs in a background worker so it is not slowed down in inactive tabs, but a browser that puts the tab to sleep or discards it will stop it.
- **Sound starts with the Start button.** Browsers only allow audio after you interact with the page, so press **Start** after opening it. Use **Test beep** to check your volume.
- **System notifications are optional** and depend on browser permissions. Some browsers and embedded views block them. The in-page card and beep work regardless.
- **Dates are local.** The 8:00 day boundary uses your computer's clock and time zone.

---

## Run it locally

There is nothing to build. Download `index.html` and open it in any modern browser, or serve the folder with any static server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Data saved when opened from a local file or `localhost` is kept separately from the hosted version.

## Deploy your own copy

Fork this repository, then go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and the `/ (root)` folder, and save. Your copy will be available at `https://<your-username>.github.io/<repo-name>/`.

---

## Project structure

```
.
├── index.html   # the whole app: markup, styles and logic
└── README.md
```

Settings are stored under the `pipac-v1` key in `localStorage`. All user-facing text lives in one dictionary (`D`) near the top of the script, so translating the app mostly means adding one more block there, plus a flag button and the date and plural helpers next to it.

## Contributing

Bug reports and ideas are welcome via GitHub Issues. Since the project is a single file, small focused pull requests are the easiest to review.
