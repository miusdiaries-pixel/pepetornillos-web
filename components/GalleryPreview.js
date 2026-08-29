'use client'
import { useState } from 'react'
import GalleryCard from './GalleryCard'
import Lightbox from './Lightbox'

export default function GalleryPreview({ products }) {
  const [selected, setSelected] = useState(null)

  return (
    <>
      <div className="columns-2 gap-4 sm:columns-3 lg:columns-4">
        {products.map((p) => (
          <GalleryCard key={p._id} product={p} onSelect={setSelected} />
        ))}
      </div>
      <Lightbox product={selected} onClose={() => setSelected(null)} />
    </>
  )
}
