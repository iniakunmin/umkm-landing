'use client'

import { useState } from 'react'

export default function Home() {
  const [quantity, setQuantity] = useState(1)
  const harga = 25000
  const total = harga * quantity

  const pesanWhatsApp = () => {
    const text = `Halo, saya mau pesan:\n- Qty: ${quantity}\n- Total: Rp ${total.toLocaleString('id-ID')}`
    window.open(`https://wa.me/628123456789?text=${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* HERO */}
      <section className="bg-emerald-50">
        <div className="mx-auto max-w-5xl px-4 py-16 text-center">
          <div className="mx-auto mb-6 h-24 w-24 overflow-hidden rounded-full bg-white shadow">
            <div className="flex h-full w-full items-center justify-center text-3xl">🍽️</div>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Rumah Makan Sederhana
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-neutral-600">
            rasa rumahan, harga bersahabat. fresh, higienis, dan diantar ke lokasi kamu.
          </p>
        </div>
      </section>

      {/* PRODUCT SHOWCASE */}
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h2 className="text-center text-2xl font-bold">Menu Andalan</h2>
        <p className="text-center text-gray-500">pilihan favorit pelanggan kami</p>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { emoji: '🍗', name: 'Ayam Goreng', desc: 'renyah & gurih' },
            { emoji: '🥩', name: 'Ikan Bakar', desc: 'bumbu rahasia' },
            { emoji: '🥬', name: 'Sayur Asem', desc: 'segarnya asam' },
            { emoji: '🍲', name: 'Soto Ayam', desc: 'hangat & nikmat' },
          ].map((item, i) => (
            <div key={i} className="rounded-xl border bg-white p-3 shadow-sm">
              <div className="flex aspect-square items-center justify-center text-4xl">{item.emoji}</div>
              <div className="mt-2 text-center">
                <p className="font-semibold">{item.name}</p>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PESAN SEKARANG */}
      <section className="mx-auto max-w-5xl px-4 pb-16">
        <div className="rounded-2xl border bg-gray-50 p-4 shadow-sm">
          <h3 className="text-center text-xl font-bold">Pesan Sekarang</h3>
          <div className="mt-4 space-y-3">
            <label className="block text-sm font-medium">Qty</label>
            <input
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-full rounded-lg border px-3 py-2"
            />
            <div className="text-right text-sm text-gray-600">Total: Rp {total.toLocaleString('id-ID')}</div>
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <button
              onClick={pesanWhatsApp}
              className="flex items-center justify-center gap-2 rounded-lg bg-green-600 py-3 font-semibold text-white hover:bg-green-700"
            >
              <span>🟢</span> Pesan via WhatsApp
            </button>
            <button className="flex items-center justify-center gap-2 rounded-lg bg-orange-500 py-3 font-semibold text-white hover:bg-orange-600">
              🛒 Pesan di ShopeeFood
            </button>
            <button className="flex items-center justify-center gap-2 rounded-lg bg-red-500 py-3 font-semibold text-white hover:bg-red-600">
              🛵 Pesan di GoFood
            </button>
          </div>
        </div>
      </section>

      {/* FLOATING WA */}
      <a
        href="https://wa.me/628123456789"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-4 right-4 z-50 rounded-full bg-green-500 p-4 text-white shadow-lg hover:bg-green-600"
        aria-label="Chat WhatsApp"
      >
        💬
      </a>
    </main>
  )
}
