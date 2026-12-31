import Collaboration from '@clera/assets/photos/team/collaboration.jpg'
import TeamSharing from '@clera/assets/photos/team/team-sharing.jpg'
import CatchUp from '@clera/assets/photos/team/catch-up-outside.jpg'
import { Card } from '@/components/card'

const posts = [
  {
    title: 'Running better design reviews',
    image: Collaboration,
    meta: ['Design', '5 min'],
  },
  {
    title: 'How we share work in progress',
    image: TeamSharing,
    meta: ['Process', '4 min'],
  },
  { title: 'Walking one on ones', image: CatchUp, meta: ['Teams', '3 min'] },
]

export function ArticleGridScene() {
  return (
    <div className="grid grid-cols-3 gap-space-md">
      {posts.map(post => (
        <Card
          key={post.title}
          title={post.title}
          thumbnail={post.image}
          thumbnailMeta={post.title}
          metaItems={post.meta}
          textSize={{ title: 'md' }}
        />
      ))}
    </div>
  )
}

export function ConsistentCardsPreview() {
  return (
    <div className="grid w-full grid-cols-2 gap-space-sm">
      <Card
        title="Design reviews"
        description="Run them in 30 minutes."
        shadow="sm"
      />
      <Card title="Sharing work" description="Show drafts early." shadow="sm" />
    </div>
  )
}

export function MixedCardsPreview() {
  return (
    <div className="grid w-full grid-cols-2 gap-space-sm">
      <Card
        title="Design reviews"
        shadow="sm"
        metaItems={['Design', '5 min', 'New']}
      />
      <Card
        description="Show drafts early, get feedback sooner and ship with fewer surprises."
        shadow="sm"
      />
    </div>
  )
}

export function ShortCopyPreview() {
  return (
    <Card
      className="max-w-60"
      shadow="sm"
      title="Design reviews"
      description="A 30 minute format that keeps feedback focused."
    />
  )
}

export function LongCopyPreview() {
  return (
    <Card
      className="max-w-60"
      shadow="sm"
      title="Design reviews"
      description="In this article we look at how our team runs design reviews, why we moved to a shorter format, what we learned from a year of doing it and how you can try it."
    />
  )
}
