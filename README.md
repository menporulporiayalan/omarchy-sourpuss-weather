# Sourpuss Weather

A small cat with strong opinions about your forecast. Sourpuss adds one line below Omarchy’s three-day forecast and keeps the usual weather icon and location controls.

![A pixel cat complaining about half a moon and a sky full of dirty dishwater](preview.png)

Open the weather panel to get a new remark. The English collection includes 248 jokes and two loading lines. Some contain profanity. The cat picks lines for local daylight and current conditions, with occasional jokes about one of eight moon phases estimated on your device.

## Install

Tested on Omarchy 4.6.1. If you already have a plugin called `eby.weather`, keep it in place and resolve the name conflict first.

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

This switches the built-in Weather widget to the customized version. If the old panel stays visible, run `omarchy restart shell`. To switch back, run `omarchy plugin disable eby.weather` followed by `omarchy plugin enable omarchy.weather`.

## Location and network

The panel inherits Omarchy Weather’s periodic refresh, normally every 15 minutes. Automatic location uses geo.omarchy.org. Location searches and forecasts can send place names or coordinates to [Open-Meteo](https://open-meteo.com/) and [wttr.in](https://wttr.in/). Set a city in Weather to avoid automatic IP-based location lookup. The jokes and lunar calculation work locally.

## Development

Run `node test-mood.cjs` to check quote coverage, daylight transitions and lunar dates. Node.js is only needed for tests. This is a fork of [Omarchy Weather](https://github.com/omacom/omarchy/tree/master/shell/plugins/panels/weather). Changes to the upstream widget need to be merged manually.

MIT licensed. See [LICENSE](LICENSE) for credits.
