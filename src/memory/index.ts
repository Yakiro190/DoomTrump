// Memory layer — pluggable backends (local JSON, Pinecone, Chroma, etc.)
export class Memory {
  private store: Array<{ content: string; tags: string[] }> = []

  async store(content: string, tags: string[] = []): Promise<void> {
    this.store.push({ content, tags })
  }

  async retrieve(query: string, limit = 5): Promise<string[]> {
    if (!query || this.store.length === 0) return []
    // Simple keyword match — replace with vector search for production
    const q = query.toLowerCase()
    return this.store
      .filter((m) => m.content.toLowerCase().includes(q) || m.tags.some((t) => q.includes(t)))
      .slice(0, limit)
      .map((m) => m.content)
  }

  async clear(): Promise<void> {
    this.store = []
  }
}
