"use client"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useBlogStore } from "@/zustand/blogstore"
import axios from "axios"
import { useRouter } from "next/navigation"
import { useState } from "react"


interface IProps {
    blogs : {
        _id : string,
        title : string,
        description : string,
        userId : {
            name : string,
            email : string
        }
    }[]
}
function AdminBlogTable({blogs : initialBlog} : IProps) {
    const [blogss, setBlogs] = useState(initialBlog)

    const router = useRouter()

    const setSelectedBLog = useBlogStore((state) => state.setSelectedBLog)

    const handleSetBlogInZustand = (blog : any) => {
      setSelectedBLog(blog)
      router.push(`/blog/updateblog/${blog._id}`)
    }

    const hanldeDeleteBlog = async (id : string) =>{
        try {
    const { data } = await axios.delete(`/api/blog?slug=${id}`)

    if (data?.status == 200) {
      setBlogs(prev => prev.filter(blog => blog._id !== id))
    }
  } catch (error) {
    console.log(error)
  }
    }
  return (
    <div>
        <h1  className="text-3xl font-bold">Admin Dashboard</h1>
        <Table>
  <TableCaption>A list of your recent invoices.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead className="w-[100px]">Title</TableHead>
      <TableHead>Description</TableHead>
      <TableHead>name</TableHead>
      <TableHead className="text-right">Email</TableHead>
      <TableHead className="text-right">Action</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {blogss &&
    blogss.map((b) => (

    <TableRow key={b._id}>
      <TableCell className="font-medium">{b.title}</TableCell>
      <TableCell>{b.description.slice(0 , 50)}</TableCell>
      <TableCell>{b.userId.name}</TableCell>
      <TableCell className="text-right">{b.userId.email}</TableCell>
      <TableCell className="text-right">

      <Button onClick={() => hanldeDeleteBlog(b._id)} className="bg-red-700 text-white">DELETE</Button>
      <Button onClick={() => handleSetBlogInZustand(b)}>Update</Button>
      </TableCell>
    </TableRow>
    ))
    }
  </TableBody>
</Table>
    </div>
  )
}

export default AdminBlogTable