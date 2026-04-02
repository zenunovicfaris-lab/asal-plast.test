import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as Record<string, unknown>
    const imePrezime = typeof body.imePrezime === 'string' ? body.imePrezime.trim() : ''
    const telefon = typeof body.telefon === 'string' ? body.telefon.trim() : ''
    const usluga = typeof body.usluga === 'string' ? body.usluga : ''
    const napomena = typeof body.napomena === 'string' ? body.napomena.trim() : ''

    if (!imePrezime || !telefon) {
      return NextResponse.json(
        { error: 'Ime i prezime i telefon su obavezni.' },
        { status: 400 }
      )
    }

    console.log('[KONTAKT UPIT]', { imePrezime, telefon, usluga, napomena })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Greška servera.' }, { status: 500 })
  }
}
