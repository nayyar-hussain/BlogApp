import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";

async function page() {
  const host = (await headers()).get('host') || 'localhost:3000'
  const protocol = process.env.NODE_ENV === 'production' ? 'https' : 'http'
  const baseUrl = `${protocol}://${host}`
  const res = await fetch(`${baseUrl}/api/blog`, {
    cache: "no-store",
  });
  const data = await res.json();
  const Blogs = data.Blogs;

  if (!Blogs) {
    return <h1>No Blogs for Now</h1>;
  }

  return (
    <div>
      <h1>BLOG LIST </h1>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {Blogs &&
          Blogs.map((blog: any) => (
            <Card key={blog._id} className="md:w-[400px] rounded-2xl shadow-md">
              <div className="h-40 w-full overflow-hidden rounded-t-2xl">
                <Image
                  src={
                    blog.imageUrl ||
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
                    src={blog.userId.imageUrl}
                    alt="user"
                    width={48}
                    height={48}
                    className="rounded-full"
                  />
                  <AvatarFallback>NH</AvatarFallback>
                </Avatar>

                <div>
                  <CardTitle className="text-lg">{blog.userId.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {blog.userId.email}
                  </p>
                </div>
              </CardHeader>

              <CardContent>
                <h3 className="font-semibold text-base mb-1">{blog.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-1">
                  {blog.description}
                </p>
              </CardContent>
              <Link href={`/blog/viewmore/${blog._id}`}>
              <Button>View More</Button>
              </Link>
            </Card>
          ))}
      </div>
    </div>
  );
}

export default page;
