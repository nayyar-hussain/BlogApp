"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import axios from "axios"
import { useSession } from "next-auth/react"
import { useState } from "react"
import slugify from "slugify"

function page() {

   const [Title, setTitle] = useState('')
   const [Slug, setSlug] = useState('')
   const [Description, setDescription] = useState('')
   const [Image, setImage] = useState<File | null>(null)

   const { data : session , status} = useSession()

   if (status == 'loading'){
      return <h1>Loading...</h1>
   }
if (status === "unauthenticated") return <h1>User not logged in</h1>
   const changeTitle = (e : React.ChangeEvent<HTMLInputElement>) => {
      
      setTitle(e.target.value)
      setSlug(slugify(e.target.value, {lower : true}))
   }

   const uploadImage = async () => {
      try {
         const form = new FormData()
       form.append('file' ,Image!)
       const {data} = await axios.post('/api/upload' , form)
       if(data.status == 200){
         return {

           url : data?.upload?.secure_url,
           public_id : data?.upload?.public_id
         } 
            
       }
      } catch (error) {
         console.log(error);
         
      }
   }

   const handleSubmit = async (e : React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      let public_id : string | null = null
      let uploadUrl : string | null = null
      let upload = await uploadImage()

         if(upload) {
            public_id = upload.public_id
            uploadUrl = upload.url
         }

      const {data} = await axios.post('/api/blog', {
       title : Title , description : Description , slug : Slug , imageUrl : uploadUrl , publicId : public_id, userId : session?.user?.id
      })

      if(data.status == 200){
         alert("BLOG ADDED")
      }
   }
  return (
     <div className="min-h-screen w-full flex justify-center items-center">
      <form onSubmit={handleSubmit} className="flex flex-col gap-5" action="">
      <h1 className="font-bold">ADD BLOG</h1>

        <div><Label>Title</Label><Input onChange={changeTitle} name="title" type="text" placeholder="Write Title"/></div>
        <div>{Slug &&<Label>{ Slug}</Label>}</div>
        <div><Label>Description</Label><Textarea onChange={(e) => setDescription(e.target.value)} name="description" placeholder="Write Desc..."/></div>
        <div><Label>Image</Label><Input onChange={(e) => setImage(e.target.files?.[0] || null )} name="image" type="file"  placeholder="Add you Image"/></div>
        <Button>ADD BLOG TO CLICK</Button>

      </form>
     </div>
  )
}

export default page