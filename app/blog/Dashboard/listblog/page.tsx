import AdminBlogTable from '@/Component/AdminBlogTable'
import { ConnectToDatabase } from '@/lib/Database'
import Blog from '@/Model/Blog'
import User from '@/Model/User';

export const dynamic = 'force-dynamic';  // Prerendering disable → build pass
export const revalidate = 0;

async function page() {
    await ConnectToDatabase()
    const blogs = JSON.parse(JSON.stringify(
  await Blog.find().populate("userId")
));
  return (
    <div>
        <AdminBlogTable blogs={blogs}/>
    </div>
  )
}

export default page