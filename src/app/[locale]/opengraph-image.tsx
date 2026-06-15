import { ImageResponse } from 'next/og'

export const alt = 'Jamshidbek Boynazarov — Mobile Developer / Software Engineer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    padding: '80px',
                    background: 'linear-gradient(135deg, #0a0a0a 0%, #16181d 60%, #1c2128 100%)',
                    color: '#fafafa',
                    fontFamily: 'sans-serif',
                }}
            >
                <div
                    style={{
                        width: '72px',
                        height: '8px',
                        background: '#22d3ee',
                        borderRadius: '4px',
                        marginBottom: '40px',
                    }}
                />
                <div style={{ fontSize: '72px', fontWeight: 700, letterSpacing: '-2px' }}>
                    Jamshidbek Boynazarov
                </div>
                <div style={{ fontSize: '36px', color: '#a1a1aa', marginTop: '20px' }}>
                    Mobile Developer / Software Engineer
                </div>
                <div style={{ fontSize: '28px', color: '#22d3ee', marginTop: '64px' }}>
                    jamshiddev.uz
                </div>
            </div>
        ),
        size,
    )
}
