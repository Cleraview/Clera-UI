export interface StoryIndexEntry {
  id: string
  title: string
  type: 'docs' | 'story'
  tags?: string[]
  description?: string
}

export interface StoryIndex {
  entries: Record<string, StoryIndexEntry>
}
