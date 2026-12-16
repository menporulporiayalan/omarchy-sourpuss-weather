// Compare civil times in the forecast location, even when the computer is elsewhere.
function daylight(report, now) {
  const offset = report && report.utc_offset_seconds
  const daily = report && report.daily
  if (typeof offset === "number" && Math.abs(offset) <= 50400) {
    const local = new Date(now + offset * 1000).toISOString().slice(0, 16)
    const date = local.slice(0, 10)
    const i = daily && Array.isArray(daily.time) ? daily.time.indexOf(date) : -1
    const rise = i >= 0 && daily.sunrise && daily.sunrise[i]
    const set = i >= 0 && daily.sunset && daily.sunset[i]
    if (typeof rise === "string" && typeof set === "string" &&
        rise.startsWith(date + "T") && set.startsWith(date + "T") && rise < set)
      return local >= rise && local < set
    const observation = report.current
    if (observation && typeof observation.time === "string" &&
        observation.time.slice(0, 13) === local.slice(0, 13))
      return observation.is_day === 1
    return false
  }
  // No location clock available. Keep the fallback daylight window conservative.
  if (report && report.current && report.current.is_day === 0) return false
  const hour = new Date(now).getHours()
  return hour >= 7 && hour < 17
}

function mood(c, day) {
  if (!c) return "waiting"
  const key = condition(c)
  if (day) return key
  return key === "clear" ? "night" : key + "Night"
}

function condition(c) {
  if (!c) return "waiting"
  const w = Number(c.weatherCode)
  const m = Number(c.openMeteoWeatherCode)
  if (m >= 95 || [200,386,389,392,395].includes(w)) return "storm"
  if ((m >= 71 && m <= 77) || m === 85 || m === 86 ||
      [179,182,227,230,317,320,323,326,329,332,335,338,350,362,365,368,371,374,377].includes(w)) return "snow"
  if ((m >= 51 && m <= 82) || w === 176 || w === 185 || (w >= 263 && w <= 359)) return "rain"
  if ([45,48].includes(m) || [143,248,260].includes(w)) return "fog"
  if (Number(c.windspeedKmph) >= 35) return "wind"
  if (Number(c.temp_C) >= 32) return "hot"
  if (c.temp_C !== "" && Number(c.temp_C) <= 8) return "cold"
  if (m >= 2 || [116,119,122].includes(w)) return "cloud"
  return "clear"
}

// Exhaust each condition's deck before repeating, including across refills.
function draw(decks, key) {
  const deck = decks[key] || (decks[key] = { left: [], last: -1 })
  if (!deck.left.length) {
    const count = key === "waiting" ? 2 : (key === "clear" || key === "night" ? 8 : 12)
    for (let i = 0; i < count; i++) deck.left.push(i)
  }
  let index = Math.floor(Math.random() * deck.left.length)
  if (deck.left[index] === deck.last) index = (index + 1) % deck.left.length
  deck.last = deck.left.splice(index, 1)[0]
  return deck.last
}

// Approximate geocentric elongation, using the largest periodic lunar
// longitude terms and the solar equation of center. UTC days from J2000.
function phase(now) {
  const d = now / 86400000 - 10957.5
  const D = 297.8501921 + 12.19074912 * d
  const M = 357.5291092 + 0.98560028 * d
  const L = 134.9633964 + 13.06499295 * d
  const F = 93.272095 + 13.22935024 * d
  function sin(x) { return Math.sin(x * Math.PI / 180) }
  const angle = D + 6.289*sin(L) + 1.274*sin(2*D-L) + 0.658*sin(2*D)
    + 0.214*sin(2*L) - 2.101*sin(M) - 0.114*sin(2*F) - 0.020*sin(2*M)
    + 0.059*sin(2*D-2*L) + 0.057*sin(2*D-M-L) + 0.053*sin(2*D+L)
  const degrees = (angle % 360 + 360) % 360
  // Keep "full", "new" and quarter jokes within about one day of the event.
  const nearest = Math.round(degrees / 90)
  return Math.abs(degrees - nearest*90) <= 12
    ? (nearest * 2) % 8 : Math.floor(degrees / 90) * 2 + 1
}

// Lead with the lunar line, then mix in the regular day or night deck.
function remark(decks, key, lunar) {
  if (key === "waiting") return key + draw(decks, key)
  const condition = key === "night" ? "clear" : key.replace(/Night$/, "")
  const id = "moon." + condition + "." + lunar
  const gap = condition === key ? 6 : 4
  const count = decks[id] || 0
  decks[id] = (count + 1) % gap
  return count === 0 ? id : key + draw(decks, key)
}
