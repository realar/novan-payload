'use client'
import { cn } from '@/utilities/ui'
import useClickableCard from '@/utilities/useClickableCard'
import Link from 'next/link'
import React, { Fragment, useEffect, useRef, useState, useCallback } from 'react'

import type { Post } from '@/payload-types'
import { Media } from '@/components/Media'

export type CardPostData = Pick<Post, 'slug' | 'categories' | 'meta' | 'title'>

export const Card: React.FC<{
  alignItems?: 'center'
  className?: string
  doc?: CardPostData
  relationTo?: 'posts'
  showCategories?: boolean
  title?: string
}> = (props) => {
  const { card, link } = useClickableCard({})
  const { className, doc, relationTo, showCategories, title: titleFromProps } = props

  const { slug, categories, meta, title } = doc || {}
  const { description, image: metaImage } = meta || {}

  const hasCategories = !!(categories && Array.isArray(categories) && categories.length > 0)
  const titleToUse = titleFromProps || title
  const sanitizedDescription = description?.replace(/\n/g, ' ').trim()
  const href = slug ? `/${relationTo}/${slug}` : '#'

  const [isActive, setIsActive] = useState(false)
  const ref = useRef<HTMLDivElement | null>(null)

  // объединяем ref
  const setRefs = useCallback(
    (el: HTMLDivElement | null) => {
      if (el && card.ref && 'current' in card.ref) {
        (card.ref as React.RefObject<HTMLDivElement>).current = el
      }
      ref.current = el
    },
    [card]
  )

  useEffect(() => {
    if (!ref.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsActive(entry.isIntersecting)
        })
      },
      {
        root: null,
        threshold: [0.6], // можно расширить [0, 0.6, 1]
      }
    )

    observer.observe(ref.current)

    return () => {
      if (ref.current) observer.unobserve(ref.current)
    }
  }, [])

  return (
    <article
      className={cn(
        'relative overflow-hidden bg-card group hover:cursor-pointer',
        className,
        isActive && 'active-mobile'
      )}
      ref={setRefs}
    >
      {/* Изображение */}
      <div className="relative w-full h-full image-wrapper">
        {!metaImage && (
          <div className="w-full h-48 bg-gray-300 flex items-center justify-center text-gray-600">
            No image
          </div>
        )}
        {metaImage && typeof metaImage !== 'string' && (
          <Media
            resource={metaImage}
            size="33vw"
            className="w-full h-full object-cover"
          />
        )}
        {metaImage && typeof metaImage === 'string' && (
          <img
            src={metaImage}
            alt={titleToUse || 'Post image'}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      {/* Радиальный градиент */}
      <div
        aria-hidden
        className="absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at bottom left, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.55) 38%, rgba(0,0,0,0.15) 60%, rgba(0,0,0,0) 78%)',
        }}
      />

      {/* Текст */}
      <div
        className={cn(
          "absolute bottom-0 left-0 z-20 p-4 text-white max-w-[85%] transition-all duration-300 opacity-0 translate-y-2",
          "group-hover:opacity-100 group-hover:translate-y-0",
          "active-mobile:opacity-100 active-mobile:translate-y-0"
        )}
      >
        {showCategories && hasCategories && (
          <div className="uppercase text-xs mb-1">
            {categories?.map((category, index) => {
              if (typeof category === 'object') {
                const categoryTitle = category.title || 'Untitled'
                const isLast = index === categories.length - 1
                return (
                  <Fragment key={index}>
                    {categoryTitle}
                    {!isLast && <>,&nbsp;</>}
                  </Fragment>
                )
              }
              return null
            })}
          </div>
        )}

        {titleToUse && (
          <h3 className="text-base font-semibold leading-tight">
            <Link
              className="not-prose focus:outline-none focus:ring-2 focus:ring-white rounded"
              href={href}
              ref={link.ref}
            >
              {titleToUse}
            </Link>
          </h3>
        )}

        {sanitizedDescription && (
          <p className="text-sm mt-1 line-clamp-3">{sanitizedDescription}</p>
        )}
      </div>
    </article>
  )
}