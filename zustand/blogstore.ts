import { create } from "zustand"


interface IBlog {
    title : string,
    description : string
    imageUrl : File | null
    slug : string
}

interface IBlogStore {
    selectedBlog : IBlog | null
    setSelectedBLog : (blog : IBlog) => void
}

export const useBlogStore = create<IBlogStore>((set) => ({
    selectedBlog : null,
    setSelectedBLog : (blog) => set({selectedBlog : blog})
}))
