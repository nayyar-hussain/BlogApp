import { ConnectToDatabase } from "@/lib/Database";
import Blog from "@/Model/Blog";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req : NextRequest) {
    await ConnectToDatabase()
    const slug = req.nextUrl.searchParams.get('slug');
    if(slug){
        const Blogs = await Blog.findOne({slug})
            return NextResponse.json({status : 200 , Blogs : Blogs.publicId})

    }
    else {

        const Blogs = await Blog.find().populate('userId')
        return NextResponse.json({status : 200 , Blogs})
    }
}

export async function POST(req: NextRequest) {
    const {title , slug , description , imageUrl , userId , publicId} = await req.json()
    console.log(title , slug , description , imageUrl , userId , publicId);

    if(!title  || !slug || !description || !imageUrl || !userId || !publicId) {
        return NextResponse.json({status : 404})
    }

    await ConnectToDatabase()

    const Blogs = await Blog.create({
      userId,  title , description , slug , imageUrl , publicId
    })

    return NextResponse.json({status : 200 , Blogs})
    
}

export async function DELETE(req : NextRequest) {
    const {searchParams} = new URL (req.url)
    const slug = searchParams.get('slug')
    console.log(slug);
    
    if(!slug) {
        return NextResponse.json({status : 404 , msg : "slug not found"})

    }
    await ConnectToDatabase()
    await Blog.findOneAndDelete({_id : slug})

    return NextResponse.json({status : 200})
}
export async function PUT(req : NextRequest) {
    
    const {searchParams} = new URL (req.url)
    const id = searchParams.get('id')
    if(!id) {
        return NextResponse.json({status : 404 , msg : "slug not found"})

    }

     const {title , slug , description , imageUrl , publicId} = await req.json()
    console.log(title , slug , description , imageUrl , publicId);

    if(!title  || !slug || !description || !imageUrl || !publicId) {
        return NextResponse.json({status : 404})
    }
    await ConnectToDatabase()

    await Blog.findByIdAndUpdate(id , {title , slug , description , imageUrl , publicId} , {new : true})

    return NextResponse.json({status : 200})
}

