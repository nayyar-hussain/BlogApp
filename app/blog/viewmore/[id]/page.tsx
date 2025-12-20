import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConnectToDatabase } from "@/lib/Database";
import Blog from "@/Model/Blog";
import User from "@/Model/User";
import Image from "next/image";

async function page({ params }: { params: { id: string } }) {
  await ConnectToDatabase()
  const { id } = await params;
  const blogs = await Blog.findById(id).populate("userId");
  return (
    <div>
      <Card className="md:w-[400px] rounded-2xl shadow-md px-2">
        <div className="h-40 w-full overflow-hidden rounded-t-2xl">
          <Image
            src={
              blogs.imageUrl ||
              "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            }
            alt="cover"
            className="h-full w-full object-cover"
            width={400} // realistic width of the card
            height={160}
            placeholder="empty"
          />
        </div>

        <CardHeader className="flex flex-row items-center gap-4">
          <Avatar className="h-12 w-12">
            <Image
              src={blogs.userId.imageUrl}
              alt="user"
              width={48}
              height={48}
              className="rounded-full"
            />
            <AvatarFallback>NH</AvatarFallback>
          </Avatar>

          <div>
            <CardTitle className="text-lg">{blogs.userId.name}</CardTitle>
            <p className="text-sm text-muted-foreground">
              {blogs.userId.email}
            </p>
          </div>
        </CardHeader>

        <CardContent>
          <h3 className="font-semibold text-base mb-1">{blogs.title}</h3>
          <p className="text-sm text-muted-foreground ">{blogs.description}</p>
        
        </CardContent>
      </Card>
    </div>
  );
}

export default page;
