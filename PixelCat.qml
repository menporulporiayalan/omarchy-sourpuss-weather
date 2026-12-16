import QtQuick
import qs.Commons

Item {
  id: sprite
  readonly property int unit: Math.max(1, Math.round(Style.space(40) / 20))
  width: 20 * unit
  height: 15 * unit

  // Draw on a whole-pixel grid to keep the sleepy eyes sharp at small sizes.
  readonly property var rows: [
    "...##..........##...",
    "...#b#........#b#...",
    "...#pp########pp#...",
    "...#pbbbbbbbbbbp#...",
    "..#bbbbbbbbbbbbbb#..",
    "..#bbbbbbbbbbbbbb#..",
    "..#bbbbbbbbbbbbbb#..",
    "..#byyyybbbbyyyyb#..",
    "..#byybbbwwbbbyyb#..",
    "###bbbbbwwwwbbbbb###",
    "..#bbbwwwppwwwbbb#..",
    "##.#bwwwwbbwwwwb#.##",
    "....###wwwwww###....",
    "...#www######www#...",
    "...#wgw#....#wgw#..."
  ]
  readonly property var palette: ({
    "#": "#c3cad6", b: "#313647", p: "#f2a098",
    y: "#ffd276", w: "#fff6df", g: "#a8adba"
  })
  Repeater {
    model: sprite.rows.length
    Row {
      required property int index
      y: index * sprite.unit
      Repeater {
        model: sprite.rows[parent.index].split("")
        Rectangle {
          required property string modelData
          width: sprite.unit
          height: sprite.unit
          color: sprite.palette[modelData] || "transparent"
        }
      }
    }
  }
}
