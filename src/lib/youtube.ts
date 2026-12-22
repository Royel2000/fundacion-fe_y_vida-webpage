export function getYoutubeId(url: string): string | null {
  if (!url) return null;

  const patterns = [
    /youtu\.be\/([\w-]{11})/,
    /[?&]v=([\w-]{11})/,
    /youtube(?:-nocookie)?\.com\/(?:embed|shorts|live)\/([\w-]{11})/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }

  return /^[\w-]{11}$/.test(url) ? url : null;
}
