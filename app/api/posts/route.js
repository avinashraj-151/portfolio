import { revalidatePath } from "next/cache"
import { NextResponse } from "next/server"
import { auth } from "@/auth"
import { deletePost } from "@/lib/supabase"

/** Deletes a published post. Used by the owner's stories page; readers never call the API. */
export async function DELETE(request) {
  try {
    const session = await auth()
    if (session?.user?.role !== "admin" || !session.user.email) {
      return NextResponse.json(
        { success: false, error: "Please log in to delete a post." },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Missing post ID" },
        { status: 400 }
      )
    }

    const result = await deletePost(id, session.user.email)
    if (!result.success) {
      return NextResponse.json(result, { status: 403 })
    }

    revalidatePath("/", "layout")
    return NextResponse.json({ success: true, id })
  } catch (err) {
    console.error("DELETE /api/posts error:", err)
    return NextResponse.json(
      { success: false, error: err.message || "Failed to delete post" },
      { status: 500 }
    )
  }
}

