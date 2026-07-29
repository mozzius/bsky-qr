import { NextRequest } from 'next/server';
import QRCode from 'qrcode';

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const url = request.nextUrl
  const channel = url.searchParams.get('channel')
  if (!channel) throw new Error('Missing channel')

  const search = new URLSearchParams({ channel })

  for (const key of [
    'releaseVersion',
    'iosBuildNumber',
    'androidBuildNumber',
  ]) {
    const value = url.searchParams.get(key)
    if (value) search.set(key, value)
  }

  const payload = `bluesky://intent/apply-ota?${search.toString()}`
  const qrCode = await QRCode.toBuffer(payload, { width: 1200 })

  return new Response(new Uint8Array(qrCode), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
