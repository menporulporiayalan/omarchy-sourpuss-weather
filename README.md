# Sourpuss Weather

**A grumpy pixel cat for Omarchy’s three-day forecast.**

![Three examples of the cat commenting on cloudy weather, including “The sky looks like the water you rinsed the mop in.”](preview.gif)

Click the weather icon in your Omarchy bar. Below the forecast, a tiny cat delivers its verdict. Open the panel again for another line. The GIF shows three real examples. [View a still screenshot](preview.png).

| When | The cat says |
| --- | --- |
| Rain at night | “One drip every eleven seconds. Ask me how I know.” |
| Wind during the day | “The neighbour’s pants have landed. No sign of the neighbour.” |
| New moon and heat | “Who turned off the light and left the oven on?” |

Sourpuss picks from **248 jokes and two loading lines** in English. Some contain profanity. It uses the forecast location’s sunrise and sunset when available and estimates eight moon phases locally. The weather icon, location controls and forecast come from Omarchy Weather.

## Install

Tested on **Omarchy 4.6.1** with its Quickshell bar, Git and curl. No API key required. The plugin runs inside the shell with your user permissions. Review the code before installing.

Enabling Sourpuss replaces the built-in Weather widget. If you already have a plugin called `eby.weather`, resolve that name conflict first.

```bash
omarchy plugin add https://github.com/menporulporiayalan/omarchy-sourpuss-weather.git --enable
```

### Manual installation

Alternatively, download the [release ZIP](https://github.com/menporulporiayalan/omarchy-sourpuss-weather/releases/latest), extract it, and run these commands from the folder containing `manifest.json`.

```bash
omarchy plugin validate "$PWD" &&
mkdir -p ~/.config/omarchy/plugins &&
mkdir ~/.config/omarchy/plugins/eby.weather &&
cp -R BarWidget.qml Panel.qml PixelCat.qml Model.js Mood.js i18n manifest.json ~/.config/omarchy/plugins/eby.weather/ &&
omarchy-shell shell rescanPlugins &&
omarchy plugin enable eby.weather
```

## Restore the original widget

If the panel hasn’t changed after installation, run `omarchy restart shell`. To switch back while keeping Sourpuss installed, run the first two commands below. The last command removes Sourpuss from your plugins directory.

```bash
omarchy plugin disable eby.weather
omarchy plugin enable omarchy.weather
omarchy plugin remove eby.weather
```

## Location and network

The panel inherits Omarchy Weather’s periodic refresh, normally every 15 minutes. Automatic location uses geo.omarchy.org. Location searches and forecasts can send place names or coordinates to [Open-Meteo](https://open-meteo.com/) and [wttr.in](https://wttr.in/). Set a city in Weather to avoid automatic IP-based location lookup. The jokes and lunar calculation work locally.

## Suggest a joke

[Open an issue](https://github.com/menporulporiayalan/omarchy-sourpuss-weather/issues/new) with the weather, time of day and your one-liner. For example, what would the cat say about fog on a full moon?

## Development

Run `node test-mood.cjs` to check quote coverage, daylight transitions and lunar dates. Node.js is only needed for tests. This is a fork of [Omarchy Weather](https://github.com/omacom/omarchy/tree/master/shell/plugins/panels/weather). Changes to the upstream widget need to be merged manually.

MIT licensed. See [LICENSE](LICENSE) for credits.
