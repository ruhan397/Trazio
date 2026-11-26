
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export async function testSupabaseConnection() {
  try {
    const response = await fetch(`${supabaseUrl}/auth/v1/settings`, {
      headers: {
        apikey: supabaseKey,
      },
    })

    if (!response.ok) {
      throw new Error(`Connection failed: ${response.status}`)
    }

    console.log("TRAZIO Supabase Connection Successful!")
    return true
  } catch (error) {
    console.error("Supabase Connection Error:", error)
    return false
  }
}
