// --- WEATHER (WMO codes from Open-Meteo) ---
export function describeWeather(code, isDay = 1) {
  if (code === 0)
    return { label: isDay ? 'Clear sky' : 'Clear night', icon: isDay ? '☀️' : '🌙', kind: 'clear' };
  if (code === 1) return { label: 'Mostly clear', icon: isDay ? '🌤️' : '🌙', kind: 'clear' };
  if (code === 2) return { label: 'Partly cloudy', icon: '⛅', kind: 'cloud' };
  if (code === 3) return { label: 'Overcast', icon: '☁️', kind: 'cloud' };
  if (code === 45 || code === 48) return { label: 'Foggy', icon: '🌫️', kind: 'fog' };
  if (code >= 51 && code <= 57) return { label: 'Drizzle', icon: '🌦️', kind: 'rain' };
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82))
    return { label: 'Rain', icon: '🌧️', kind: 'rain' };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86)
    return { label: 'Snow', icon: '❄️', kind: 'snow' };
  if (code >= 95) return { label: 'Thunderstorm', icon: '⛈️', kind: 'storm' };
  return { label: 'Mild', icon: '🌥️', kind: 'cloud' };
}

export function cozyAdvice({ feelsC, code, isDay }) {
  const { kind } = describeWeather(code, isDay);
  let score = 50 + (18 - feelsC) * 2.2;
  if (kind === 'rain' || kind === 'storm') score += 18;
  if (kind === 'snow') score += 22;
  if (kind === 'fog') score += 10;
  if (!isDay) score += 8;
  if (kind === 'clear' && feelsC > 22) score -= 15;
  score = Math.max(5, Math.min(99, Math.round(score)));

  if (kind === 'snow' || feelsC <= 3)
    return {
      score,
      title: 'Wrap-up-and-stay-in weather',
      ids: ['p1', 'p5', 'p2'],
      text: 'It is properly cold out. Sink into deep bouclé, switch on a warm pendant glow and let the outside world wait.',
    };
  if (kind === 'rain' || kind === 'storm')
    return {
      score,
      title: 'A rainy-day reading nook',
      ids: ['p2', 'p5', 'p6'],
      text: 'Rain on the window is the best excuse for a soft lounge chair, a warm lamp and a low table for your tea.',
    };
  if (kind === 'fog')
    return {
      score,
      title: 'Soft light for a soft-focus day',
      ids: ['p5', 'p4', 'p1'],
      text: 'Fog makes everything quiet. Layer warm light and a calm bedroom corner to match the mood.',
    };
  if (feelsC >= 27)
    return {
      score,
      title: 'Keep it cool and airy',
      ids: ['p6', 'p3', 'p8'],
      text: 'Hot day. Cool travertine, light oak and a sculptural vessel keep a room feeling fresh.',
    };
  if (kind === 'clear')
    return {
      score,
      title: 'Bright day, gather-around table',
      ids: ['p3', 'p7', 'p8'],
      text: 'Beautiful light today. Time for a long lunch around solid oak with flowers in a handmade vessel.',
    };
  return {
    score,
    title: 'A calm, in-between kind of day',
    ids: ['p2', 'p4', 'p5'],
    text: 'Not too hot, not too cold. A good moment to refresh a corner with a quiet chair, a restful bed and soft light.',
  };
}
