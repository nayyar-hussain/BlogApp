import cloudinary from "@/lib/Cloudinary";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    const form = await req.formData()
    const file = form.get('file') as File
    const publicId = form.get('public_id') as string | null
    if(publicId){
        await cloudinary.uploader.destroy(publicId)
    }

    if(!file){
        return NextResponse.json({status : 404})
    }

    const buffer = Buffer.from(await file.arrayBuffer())

    const upload : any = await new Promise((reslove , reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {folder : 'new-Blog'},
            (error ,result) => {
                if(error) reject(error)
                else reslove(result)
            }
        )
        stream.end(buffer)
    })

    return NextResponse.json({status : 200 , upload})

}