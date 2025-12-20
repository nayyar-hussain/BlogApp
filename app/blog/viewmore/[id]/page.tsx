import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConnectToDatabase } from "@/lib/Database";
import Blog from "@/Model/Blog";
import User from "@/Model/User"; // ← Ye import important hai (MissingSchemaError fix)
import Image from "next/image";
import { notFound } from "next/navigation";

async function page({ params }: { params: { id: string } }) {
  await ConnectToDatabase();

  const { id } = await params; // ← await HATAYA – ye sahi hai!

  const blog = await Blog.findById(id).populate("userId");

  // Agar blog nahi mila → 404 page dikhao
  if (!blog) {
    notFound();
  }

  // Safe fallback agar user delete ho gaya ho
  const user = blog.userId || {
    name: "Deleted User",
    email: "unknown@example.com",
    imageUrl: null,
  };

  return (
    <div className="flex justify-center items-center min-h-screen p-4 bg-gray-50">
      <Card className="md:w-[400px] rounded-2xl shadow-lg">
        <div className="h-40 w-full overflow-hidden rounded-t-2xl">
          <Image
            src={
              blog.imageUrl ||
              "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            }
            alt="Blog cover"
            width={400}
            height={160}
            className="h-full w-full object-cover"
            priority
          />
        </div>

        <CardHeader className="flex flex-row items-center gap-4">
          <Avatar className="h-12 w-12">
            {user.imageUrl ? (
              <Image
                src={user.imageUrl}
                alt="User avatar"
                width={48}
                height={48}
                className="rounded-full object-cover"
              />
            ) : (
              <AvatarFallback>
                {user.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            )}
          </Avatar>

          <div>
            <CardTitle className="text-lg">{user.name}</CardTitle>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
        </CardHeader>

        <CardContent>
          <h3 className="font-semibold text-base mb-2">{blog.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {blog.description}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default page;