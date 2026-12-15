import { supabase } from "@/lib/supabase"; // أو مسار كليانت supabase لديك

export async function getTransportServices() {
  try {
    const { data, error } = await supabase
      .from("transport_services") // تأكد من اسم الجدول في Supabase
      .select(`
        *,
        listing_images (
          image_url,
          is_cover,
          sort_order
        )
      `)
      .eq("status", "published"); // أزل هذا السطر إذا لم تكن تستخدم خانة status

    if (error) {
      // طباعة تفاصيل الخطأ المحددة من Supabase بدل الكائن الفارغ
      console.error("Supabase Transport Fetch Error:", {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
      });
      return [];
    }

    if (!data) return [];

    // تحويل البيانات لتناسب المكون وإصلاح مصفوفة الصور
    return data.map((item: any) => {
      const rawImages = Array.isArray(item.listing_images) ? item.listing_images : [];
      
      const sortedImages = [...rawImages]
        .sort((a: any, b: any) => {
          if (a.is_cover) return -1;
          if (b.is_cover) return 1;
          return (a.sort_order ?? 0) - (b.sort_order ?? 0);
        })
        .map((img: any) => img.image_url)
        .filter((url: string) => typeof url === "string" && url.trim() !== "");

      return {
        ...item,
        images: sortedImages.length > 0 ? sortedImages : ["/images/categories/transport/hero.jpg"],
      };
    });
  } catch (err) {
    console.error("Unexpected error fetching transport services:", err);
    return [];
  }
}
export async function getTransportServiceById(id: string) {
try {
const services = await getTransportServices();
if (!Array.isArray(services)) return null;
return services.find((item: { id?: string | number }) => String(item.id) === String(id)) ?? null;
} catch (err) {
console.error("getTransportServiceById Error:", err);
return null;
}
}

