import type { Post, ArchiveBlock as ArchiveBlockProps } from '@/payload-types'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import RichText from '@/components/RichText'
import { Card } from '@/components/Card' // путь при необходимости подкорректируйте

export const ArchiveBlock: React.FC<
  ArchiveBlockProps & {
    id?: string
  }
> = async (props) => {
  const { id, categories, introContent, limit: limitFromProps, populateBy, selectedDocs } = props

  const limit = limitFromProps ?? 3
  let posts: Post[] = []

  if (populateBy === 'collection') {
    const payload = await getPayload({ config: configPromise })

    const flattenedCategories = categories?.map((category) => {
      if (typeof category === 'object') return category.id
      return category
    })

    const fetchedPosts = await payload.find({
      collection: 'posts',
      depth: 1,
      limit,
      ...(flattenedCategories && flattenedCategories.length > 0
        ? {
            where: {
              categories: {
                in: flattenedCategories,
              },
            },
          }
        : {}),
    })

    posts = fetchedPosts.docs
  } else {
    if (selectedDocs?.length) {
      const filteredSelectedPosts = selectedDocs
        .map((post) => (typeof post.value === 'object' ? post.value : null))
        .filter(Boolean) as Post[]

      posts = filteredSelectedPosts.slice(0, limit)
    }
  }

  return (
    <section className="my-16" id={`block-${id}`}>
      {introContent && (
        <div className="container mb-16">
          <RichText className="ms-0 max-w-[48rem]" data={introContent} enableGutter={false} />
        </div>
      )}

      <div className="container">
        {posts.length === 0 ? (
          <div className="text-muted-foreground">Нет постов для отображения.</div>
        ) : (
          <div
            className="
              columns-1 sm:columns-2 lg:columns-3 xl:columns-4
              gap-6
              [column-fill:balance]
            "
          >
            {posts.map((post) => (
    <div key={post.id} className="mb-6 break-inside-avoid">
      <div className="image-wrapper group overflow-hidden rounded-lg">
        <Card doc={post} relationTo="posts" showCategories />
      </div>
    </div>
  ))}
          </div>
        )}
      </div>
    </section>
  )
}