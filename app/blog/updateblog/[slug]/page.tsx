"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useBlogStore } from '@/zustand/blogstore'
import axios from 'axios'
import { useParams } from 'next/navigation'
import React, {  useEffect, useState } from 'react'
import slugify from 'slugify'

function page() {

  const selectedBlog = useBlogStore((state) => state.selectedBlog)

    const {slug} = useParams()
       const [Title, setTitle] = useState('')
       const [Slug, setSlug] = useState('')
       const [Description, setDescription] = useState('')
       const [publicId, setPublicId] = useState<string | null>('')
       const [Image, setImage] = useState<File | null>(null)
    

       const fetchPublicId = async () => {
        const {data} = await axios.get(`/api/blog/?id=${slug}`)
        setPublicId(data.Blogs)
       }
    
    useEffect(() => {
      if(selectedBlog){

        setTitle(selectedBlog.title)
        setSlug(selectedBlog.slug)
        setDescription(selectedBlog.description)
      }

      fetchPublicId()
    }, [])
    
    const changeTitle = (e : React.ChangeEvent<HTMLInputElement>) => {
      setTitle(e.target.value)
      setSlug(slugify(e.target.value , {lower : true}))
    }

    const uploadImage = async () => {
      const form = new FormData()
    

         form.append('file' , Image!)
      
      
        form.append('publicId' , publicId!)
      

     const {data} =  await axios.post('/api/upload', form)

     if(data.status == 200){
      return {
        url : data?.upload?.secure_url,
        publicId : data?.upload?.public_id
      }
     }
    }
    
    const handleSubmit = async (e : React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      let uploadUrl : string | null = null
      let public_id : string | null = null

      const upload = await uploadImage()
      if(upload){
        uploadUrl = upload.url
        public_id = upload.publicId
      }



      const {data} = await axios.put(`/api/blog?id=${slug}`,{title : Title ,description : Description ,slug: Slug , imageUrl : uploadUrl ,publicId : public_id})
      if(data.status == 200){
        alert('updated blog')
      }

    }
  return (
    <div className="min-h-screen w-full flex justify-center items-center">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5" >
      <h1 className="font-bold">ADD BLOG</h1>

        <div><Label>Title</Label><Input onChange={changeTitle} name="title" value={Title} type="text" placeholder="Write Title"/></div>
        <div>{Slug &&<Label>{ Slug}</Label>}</div>
        <div><Label>Description</Label><Textarea value={Description} onChange={(e) => setDescription(e.target.value)} name="description" placeholder="Write Desc..."/></div>
        <div><Label>Image</Label><Input  onChange={(e) => setImage(e.target.files?.[0] || null )} name="image" type="file"  placeholder="Add you Image"/></div>
        <Button>ADD BLOG TO CLICK</Button>

      </form>
     </div>
    
  )
}

export default page